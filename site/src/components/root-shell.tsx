import type { ReactNode } from "react";
import { Google_Sans } from "next/font/google";
import type { Lang } from "@/lib/i18n";

const googleSans = Google_Sans({
  subsets: ["cyrillic", "latin"],
  weight: ["400", "500", "700"],
  display: "swap",
  variable: "--font-google-sans",
});

const LANG_BOOT = `(function(){try{
var ua=navigator.userAgent||'';
var bot=/bot|crawler|spider|slurp|mediapartners|yandex\\w*(images|metrika|webmaster|news|verticals)|baidu|duckduck|applebot|gptbot|chatgpt|oai-search|claude|anthropic|perplexity|ccbot|meta-external|duckassist|youbot|cohere|bytespider|amazonbot|inspectiontool|headless|lighthouse|pagespeed|pingdom|uptime|fetcher|whatsapp|facebookexternalhit|discordbot|slackbot|vkshare|pinterest/i.test(ua);
var KEY='melni-lang';
var cur=document.documentElement.lang==='ru'?'ru':'en';
var saved=null;try{saved=localStorage.getItem(KEY)}catch(e){}
var pref=saved||String(navigator.language||'').toLowerCase().indexOf('ru')===0?'ru':'en';
if(!bot&&pref!==cur){var a=document.querySelector('link[rel="alternate"][hreflang="'+pref+'"]');if(a&&a.href&&a.href!==location.href){location.replace(a.href);return;}}
document.addEventListener('click',function(e){var el=e.target&&e.target.closest?e.target.closest('a[data-langset]'):null;if(el)try{localStorage.setItem(KEY,el.getAttribute('data-langset'))}catch(x){}},true);
if(!bot){var p=location.pathname.replace(/\\/index\\.html$/,'/').replace(/\\.html$/,'');if(p.length>1&&p.charAt(p.length-1)==='/')p=p.slice(0,-1);var key='p.'+(p===''||p==='/'?'home':p.replace(/^\\//,'').replace(/[^A-Za-z0-9]+/g,'.').replace(/^\\.+|\\.+$/g,''));try{if(!sessionStorage.getItem('melni-hit-'+key)){sessionStorage.setItem('melni-hit-'+key,'1');var im=new Image();im.referrerPolicy='no-referrer';im.src='https://abacus.jasoncameron.dev/hit/melniapps.com/'+encodeURIComponent(key);}}catch(e){}}
}catch(e){}})();`;

export function RootShell({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html lang={lang} className={googleSans.variable}>
      <body>
        {children}
        <script dangerouslySetInnerHTML={{ __html: LANG_BOOT }} />
      </body>
    </html>
  );
}
