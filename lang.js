(function () {
    var KEY = 'melni-lang';

    function currentLang() {
        return document.documentElement.lang === 'ru' ? 'ru' : 'en';
    }

    function savedLang() {
        try {
            var value = localStorage.getItem(KEY);
            return value === 'ru' || value === 'en' ? value : null;
        } catch (e) {
            return null;
        }
    }

    function browserLang() {
        var primary = navigator.language || (navigator.languages && navigator.languages[0]) || '';
        return String(primary).toLowerCase().indexOf('ru') === 0 ? 'ru' : 'en';
    }

    function alternate(lang) {
        var link = document.querySelector('link[rel="alternate"][hreflang="' + lang + '"]');
        return link && link.href ? link.href : '';
    }

    function withSearch(href) {
        try {
            var url = new URL(href, location.origin);
            var incoming = new URLSearchParams(location.search);
            incoming.forEach(function (value, key) {
                if (!url.searchParams.has(key)) url.searchParams.append(key, value);
            });
            if (!url.hash && location.hash) url.hash = location.hash;
            return url.toString();
        } catch (e) {
            return href;
        }
    }

    function pageKey(path) {
        var clean = String(path || '/').replace(/\/index\.html$/, '/').replace(/\.html$/, '');
        if (clean.length > 1 && clean.charAt(clean.length - 1) === '/') clean = clean.slice(0, -1);
        if (!clean || clean === '/') return 'p.home';
        var slug = clean.replace(/^\//, '').replace(/[^A-Za-z0-9]+/g, '.').replace(/^\.+|\.+$/g, '');
        var key = 'p.' + slug;
        return key.length > 64 ? key.slice(0, 64) : key;
    }

    function viaKey(raw) {
        var code = String(raw || '').replace(/[^A-Za-z0-9._-]/g, '').slice(0, 40);
        if (code.length < 2) return '';
        var key = 'v.' + code;
        return key.length > 64 ? key.slice(0, 64) : key;
    }

    function hit(key) {
        try {
            if (sessionStorage.getItem('melni-hit-' + key)) return;
            sessionStorage.setItem('melni-hit-' + key, '1');
        } catch (e) {}
        var ping = new Image();
        ping.referrerPolicy = 'no-referrer';
        ping.src = 'https://abacus.jasoncameron.dev/hit/melniapps.com/' + encodeURIComponent(key);
    }

    function trackVisit() {
        var host = String(location.hostname || '').replace(/^www\./, '');
        if (host !== 'melniapps.com') return;
        hit(pageKey(location.pathname));
        var params = new URLSearchParams(location.search);
        var via = viaKey(params.get('via') || params.get('ref') || params.get('from'));
        if (via) hit(via);
    }

    function isCrawler() {
        var ua = navigator.userAgent || '';
        return /bot|crawler|spider|slurp|mediapartners|yandex\w*(images|metrika|webmaster|news|verticals|antivirus|screenshoter|adnet)|baidu|duckduck|applebot|gptbot|chatgpt|oai-search|claude|anthropic|perplexity|ccbot|meta-external|duckassist|youbot|cohere|bytespider|amazonbot|inspectiontool|headless|lighthouse|pagespeed|pingdom|uptime|fetcher|whatsapp|facebookexternalhit|discordbot|slackbot|vkshare|pinterest/i.test(ua);
    }

    var page = currentLang();
    var saved = savedLang();
    var preferred = saved || browserLang();

    if (!saved && page === 'ru') {
        preferred = page;
    }

    if (preferred !== page && !isCrawler()) {
        var next = alternate(preferred);
        if (next && next !== location.href) {
            location.replace(withSearch(next));
            return;
        }
    }

    if (!isCrawler()) trackVisit();

    // Guard against horizontal pan gestures outside the intentional
    // horizontal scroll strips being consumed as browser history navigation.
    var panStart = null;
    document.addEventListener('touchstart', function (event) {
        if (event.touches.length !== 1) {
            panStart = null;
            return;
        }
        var target = event.target;
        var inside = target && target.closest
            ? target.closest('.craft-strip, .awards, .price-jumps')
            : null;
        var touch = event.touches[0];
        panStart = inside ? null : { x: touch.clientX, y: touch.clientY };
    }, { passive: true });
    document.addEventListener('touchmove', function (event) {
        if (!panStart || event.touches.length !== 1) return;
        var touch = event.touches[0];
        var dx = Math.abs(touch.clientX - panStart.x);
        var dy = Math.abs(touch.clientY - panStart.y);
        if (dx > 12 || dy > 12) {
            if (dx > dy) event.preventDefault();
            panStart = null;
        }
    }, { passive: false });

    document.addEventListener('DOMContentLoaded', function () {
        var buttons = document.querySelectorAll('.lang-switcher a');
        for (var i = 0; i < buttons.length; i++) {
            buttons[i].addEventListener('click', function () {
                var label = (this.textContent || '').replace(/\s+/g, '').toLowerCase();
                if (label === 'en' || label === 'ru') {
                    try {
                        localStorage.setItem(KEY, label);
                    } catch (e) {}
                }
            });
        }
    });
})();
