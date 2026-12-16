#!/usr/bin/env python3
"""Read-only audit of GitHub clone, view, and fork stats.

One command:
    python github_repo_audit.py

Authentication, first match wins:
    GH_TOKEN or GITHUB_TOKEN environment variable
    otherwise: gh auth token
    otherwise: the GitHub login already saved for git push

The script never writes to GitHub. It only sends GET requests.
Tokens are not stored in this file.
"""

from __future__ import annotations

import csv
import json
import os
import subprocess
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

OWNER = "rickytickytavylm"
API = "https://api.github.com"
USER_AGENT = "melni-github-audit"
OUT_DIR = Path(__file__).resolve().parent / "github-audit-output"

IDENTITY_LIMITATION = (
    "GitHub не сообщает владельцу репозитория, кто клонировал код, "
    "с какого IP и из какого источника. "
    "Traffic API отдает только суммы: count, uniques и разбивку по дням. "
    "Эндпоинт traffic/popular/referrers относится к просмотрам страницы "
    "репозитория и содержит сайт-источник перехода, а не личность клонировавшего "
    "и не IP. Скачивание ZIP и копирование отдельных файлов в эту статистику "
    "клонов не входят. Журнал аудита git.clone доступен организациям, "
    "а не как список анонимных клонов личного аккаунта."
)

CLONE_CAVEAT = (
    "Клонирования за 14 дней не доказывают кражу кода. "
    "GitHub не раскрывает личности клонировавших. "
    "Число форков — текущий показатель репозитория, а не активность за 14 дней. "
    "Суммировать ежедневные uniques нельзя: один человек попадет в несколько дней. "
    "В таблице уникальные клоны взяты из поля uniques за весь период."
)


def configure_stdout() -> None:
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")


def find_gh() -> str | None:
    names = ["gh", "gh.exe"]
    path_dirs = os.environ.get("PATH", "").split(os.pathsep)
    extra = [
        os.path.join(os.environ.get("ProgramFiles", ""), "GitHub CLI"),
        os.path.join(os.environ.get("LOCALAPPDATA", ""), "GitHub CLI"),
    ]
    for folder in path_dirs + extra:
        if not folder:
            continue
        for name in names:
            candidate = Path(folder) / name
            if candidate.is_file():
                return str(candidate)
    return None


def token_from_gh() -> str | None:
    executable = find_gh()
    if not executable:
        return None
    try:
        completed = subprocess.run(
            [executable, "auth", "token"],
            capture_output=True,
            text=True,
            timeout=20,
            check=False,
        )
    except (OSError, subprocess.TimeoutExpired):
        return None
    token = (completed.stdout or "").strip()
    if completed.returncode != 0 or not token:
        return None
    return token


def token_from_git() -> str | None:
    try:
        completed = subprocess.run(
            ["git", "credential", "fill"],
            input="protocol=https\nhost=github.com\n\n",
            capture_output=True,
            text=True,
            timeout=20,
            check=False,
        )
    except (OSError, subprocess.TimeoutExpired):
        return None
    if completed.returncode != 0:
        return None
    for line in (completed.stdout or "").splitlines():
        if line.startswith("password="):
            token = line.split("=", 1)[1].strip()
            if token:
                return token
    return None


def get_token() -> str:
    for name in ("GH_TOKEN", "GITHUB_TOKEN"):
        value = os.environ.get(name, "").strip()
        if value:
            return value
    for loader in (token_from_gh, token_from_git):
        token = loader()
        if token:
            return token
    raise SystemExit(
        "Git пушит репозиторий, но отдельный доступ к API не найден.\n"
        "Проверьте, что git credential fill для github.com возвращает пароль, "
        "или задайте GH_TOKEN. Токен в код скрипта вставлять не нужно."
    )


class GitHubError(Exception):
    def __init__(self, message: str, status: int | None = None):
        super().__init__(message)
        self.status = status


def request_json(url: str, token: str, params: dict | None = None) -> tuple[object, dict]:
    if params:
        query = urllib.parse.urlencode(params)
        separator = "&" if "?" in url else "?"
        url = f"{url}{separator}{query}"
    headers = {
        "Accept": "application/vnd.github+json",
        "Authorization": f"Bearer {token}",
        "User-Agent": USER_AGENT,
        "X-GitHub-Api-Version": "2022-11-28",
    }
    last_error: Exception | None = None
    for attempt in range(4):
        req = urllib.request.Request(url, headers=headers, method="GET")
        try:
            with urllib.request.urlopen(req, timeout=60) as response:
                body = response.read().decode("utf-8")
                payload = json.loads(body) if body else None
                return payload, dict(response.headers)
        except urllib.error.HTTPError as exc:
            raw = exc.read().decode("utf-8", errors="replace")
            retry_after = exc.headers.get("Retry-After")
            remaining = exc.headers.get("X-RateLimit-Remaining")
            reset = exc.headers.get("X-RateLimit-Reset")
            if exc.code in (403, 429) and attempt < 3 and (retry_after or remaining == "0"):
                wait = int(retry_after) if retry_after and retry_after.isdigit() else 0
                if wait <= 0 and reset and reset.isdigit():
                    wait = max(0, int(reset) - int(time.time()) + 1)
                wait = min(wait or 5, 120)
                print(f"Лимит API, пауза {wait} с (попытка {attempt + 1}).", file=sys.stderr)
                time.sleep(wait)
                last_error = exc
                continue
            message = raw.strip() or exc.reason
            raise GitHubError(f"HTTP {exc.code} для {url}: {message[:300]}", exc.code) from exc
        except urllib.error.URLError as exc:
            last_error = exc
            if attempt < 3:
                time.sleep(2 * (attempt + 1))
                continue
            raise GitHubError(f"Сеть недоступна: {exc.reason}") from exc
    raise GitHubError(f"Не удалось выполнить запрос: {last_error}")


def paginate(url: str, token: str, params: dict | None = None) -> list:
    page = 1
    items: list = []
    base_params = dict(params or {})
    while True:
        base_params["per_page"] = 100
        base_params["page"] = page
        payload, _headers = request_json(url, token, base_params)
        if not isinstance(payload, list):
            raise GitHubError(f"Ожидался список, получен другой ответ: {url}")
        items.extend(payload)
        if len(payload) < 100:
            return items
        page += 1


def list_repos(token: str) -> list[dict]:
    repos = paginate(
        f"{API}/user/repos",
        token,
        {
            "affiliation": "owner",
            "visibility": "all",
            "sort": "full_name",
            "direction": "asc",
        },
    )
    owned = []
    for repo in repos:
        owner = (repo.get("owner") or {}).get("login") or ""
        if owner.lower() == OWNER.lower():
            owned.append(repo)
    return owned


def day_rows(entries: object) -> list[dict]:
    if not isinstance(entries, list):
        return []
    rows = []
    for entry in entries:
        if not isinstance(entry, dict):
            continue
        count = int(entry.get("count") or 0)
        if count <= 0:
            continue
        timestamp = str(entry.get("timestamp") or "")
        rows.append(
            {
                "date": timestamp[:10],
                "count": count,
                "uniques": int(entry.get("uniques") or 0),
            }
        )
    rows.sort(key=lambda item: item["date"])
    return rows


def traffic(owner: str, name: str, token: str, kind: str) -> dict:
    payload, _headers = request_json(
        f"{API}/repos/{owner}/{name}/traffic/{kind}",
        token,
    )
    if not isinstance(payload, dict):
        raise GitHubError(f"Пустой или неожиданный ответ traffic/{kind} для {name}")
    return payload


def list_forks(owner: str, name: str, token: str) -> list[str]:
    forks = paginate(f"{API}/repos/{owner}/{name}/forks", token, {"sort": "newest"})
    links = []
    for fork in forks:
        url = fork.get("html_url")
        if url:
            links.append(str(url))
    return links


def audit_repo(repo: dict, token: str) -> dict:
    name = repo["name"]
    full_name = repo.get("full_name") or f"{OWNER}/{name}"
    record = {
        "repository": name,
        "full_name": full_name,
        "private": bool(repo.get("private")),
        "html_url": repo.get("html_url") or "",
        "clones": None,
        "uniques": None,
        "views": None,
        "view_uniques": None,
        "forks": int(repo.get("forks_count") or 0),
        "fork_urls": [],
        "clone_days": [],
        "view_days": [],
        "error": None,
    }
    errors = []
    try:
        clones = traffic(OWNER, name, token, "clones")
        record["clones"] = int(clones.get("count") or 0)
        record["uniques"] = int(clones.get("uniques") or 0)
        record["clone_days"] = day_rows(clones.get("clones"))
    except GitHubError as exc:
        errors.append(f"clones: {exc}")
    try:
        views = traffic(OWNER, name, token, "views")
        record["views"] = int(views.get("count") or 0)
        record["view_uniques"] = int(views.get("uniques") or 0)
        record["view_days"] = day_rows(views.get("views"))
    except GitHubError as exc:
        errors.append(f"views: {exc}")
    if record["forks"] > 0:
        try:
            record["fork_urls"] = list_forks(OWNER, name, token)
        except GitHubError as exc:
            errors.append(f"forks: {exc}")
    if errors:
        record["error"] = "; ".join(errors)
    return record


def check_identity_api(token: str, sample_repo: str | None) -> dict:
    result = {
        "cloner_ip_available": False,
        "cloner_user_available": False,
        "clone_source_available": False,
        "note": IDENTITY_LIMITATION,
        "referrers_sample": None,
    }
    if not sample_repo:
        return result
    try:
        payload, _headers = request_json(
            f"{API}/repos/{OWNER}/{sample_repo}/traffic/popular/referrers",
            token,
        )
    except GitHubError as exc:
        result["referrers_error"] = str(exc)
        return result
    referrers = payload.get("referrers") if isinstance(payload, dict) else payload
    sample = referrers[0] if isinstance(referrers, list) and referrers else None
    if isinstance(sample, dict):
        result["referrers_sample_keys"] = sorted(sample.keys())
        result["referrers_sample"] = {
            "referrer": sample.get("referrer"),
            "count": sample.get("count"),
            "uniques": sample.get("uniques"),
        }
    else:
        result["referrers_sample_keys"] = []
    return result


def missing(value: object) -> str:
    return "н/д" if value is None else str(value)


def print_table(rows: list[dict]) -> None:
    headers = ["Репозиторий", "Клоны", "Уникальные", "Просмотры", "Форки"]
    prepared = []
    for row in rows:
        prepared.append(
            [
                row["repository"],
                missing(row["clones"]),
                missing(row["uniques"]),
                missing(row["views"]),
                str(row["forks"]),
            ]
        )
    widths = [len(header) for header in headers]
    for cells in prepared:
        for index, cell in enumerate(cells):
            widths[index] = max(widths[index], len(cell))
    line = " | ".join(header.ljust(widths[index]) for index, header in enumerate(headers))
    print(line)
    print("-+-".join("-" * width for width in widths))
    for cells in prepared:
        print(" | ".join(cell.ljust(widths[index]) for index, cell in enumerate(cells)))


def sort_key(row: dict) -> tuple:
    uniques = row["uniques"] if row["uniques"] is not None else -1
    clones = row["clones"] if row["clones"] is not None else -1
    return (-uniques, -clones, row["repository"].lower())


def write_reports(rows: list[dict], identity: dict) -> tuple[Path, Path]:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    stamp = datetime.now().strftime("%Y%m%d-%H%M%S")
    csv_path = OUT_DIR / f"audit-{stamp}.csv"
    json_path = OUT_DIR / f"audit-{stamp}.json"
    fieldnames = [
        "repository",
        "full_name",
        "private",
        "clones",
        "uniques",
        "views",
        "view_uniques",
        "forks",
        "clone_dates",
        "fork_urls",
        "html_url",
        "error",
    ]
    with csv_path.open("w", encoding="utf-8-sig", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=fieldnames)
        writer.writeheader()
        for row in rows:
            writer.writerow(
                {
                    "repository": row["repository"],
                    "full_name": row["full_name"],
                    "private": row["private"],
                    "clones": "" if row["clones"] is None else row["clones"],
                    "uniques": "" if row["uniques"] is None else row["uniques"],
                    "views": "" if row["views"] is None else row["views"],
                    "view_uniques": "" if row["view_uniques"] is None else row["view_uniques"],
                    "forks": row["forks"],
                    "clone_dates": "; ".join(
                        f"{day['date']} ({day['count']}/{day['uniques']})" for day in row["clone_days"]
                    ),
                    "fork_urls": " ".join(row["fork_urls"]),
                    "html_url": row["html_url"],
                    "error": row["error"] or "",
                }
            )
    document = {
        "account": OWNER,
        "generated_at": datetime.now(timezone.utc).isoformat(),
        "window_days": 14,
        "caveat": CLONE_CAVEAT,
        "identity_check": identity,
        "repositories": rows,
    }
    json_path.write_text(json.dumps(document, ensure_ascii=False, indent=2), encoding="utf-8")
    return csv_path, json_path


def main() -> int:
    configure_stdout()
    token = get_token()
    print(f"Аккаунт: {OWNER}")
    print("Читаю список репозиториев...")
    repos = list_repos(token)
    print(f"Найдено репозиториев владельца: {len(repos)}")
    rows = []
    for index, repo in enumerate(repos, start=1):
        print(f"[{index}/{len(repos)}] {repo['name']}", file=sys.stderr)
        rows.append(audit_repo(repo, token))
    rows.sort(key=sort_key)

    sample = next((row["repository"] for row in rows if row["clones"] is not None), None)
    identity = check_identity_api(token, sample)

    print()
    print(CLONE_CAVEAT)
    print()
    print(IDENTITY_LIMITATION)
    if identity.get("referrers_sample_keys") is not None:
        keys = ", ".join(identity["referrers_sample_keys"]) or "пустой список"
        print(f"Проверен ответ traffic/popular/referrers. Поля: {keys}.")
    if identity.get("referrers_error"):
        print(f"Referrers не получены: {identity['referrers_error']}")
    print()
    print_table(rows)

    active = [row for row in rows if (row["clones"] or 0) > 0]
    quiet = [
        row
        for row in rows
        if row["error"] is None and (row["clones"] or 0) == 0 and (row["views"] or 0) == 0
    ]
    failed = [row for row in rows if row["error"]]

    print()
    print("Клонирования за последние 14 дней")
    if not active:
        print("Нет репозиториев с клонами за этот период.")
    for row in active:
        print(f"- {row['repository']}: клоны {row['clones']}, уникальные {row['uniques']}")
        if row["clone_days"]:
            for day in row["clone_days"]:
                print(f"    {day['date']}: клонов {day['count']}, уникальных за день {day['uniques']}")
        else:
            print("    Даты клонов в ответе API не перечислены.")
        if row["fork_urls"]:
            print("    Форки:")
            for url in row["fork_urls"]:
                print(f"    {url}")

    print()
    print("Нулевая активность за 14 дней (нет клонов и нет просмотров)")
    if not quiet:
        print("Таких репозиториев нет.")
    for row in quiet:
        fork_note = f", форков сейчас: {row['forks']}" if row["forks"] else ""
        print(f"- {row['repository']}{fork_note}")

    print()
    print("Ошибки доступа или отсутствующие данные")
    if not failed:
        print("Ошибок нет.")
    for row in failed:
        print(f"- {row['repository']}: {row['error']}")

    csv_path, json_path = write_reports(rows, identity)
    print()
    print(f"CSV:  {csv_path}")
    print(f"JSON: {json_path}")
    return 0


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except GitHubError as exc:
        print(f"Ошибка GitHub API: {exc}", file=sys.stderr)
        raise SystemExit(1)
