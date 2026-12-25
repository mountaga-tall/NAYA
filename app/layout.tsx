import type { Metadata } from "next";
import "./globals.css";
import LanguageRuntime from "@/components/LanguageRuntime";
import PwaRuntime from "@/components/PwaRuntime";
import ReminderRuntime from "@/components/ReminderRuntime";

export const metadata: Metadata = {
  title: "Naya — Ton cycle, ton rythme",
  description:
    "Application de suivi du cycle menstruel pensée pour la Côte d'Ivoire et l'Afrique francophone.",
  manifest: "/manifest.webmanifest",
  applicationName: "Naya",
  appleWebApp: {
    capable: true,
    title: "Naya",
    statusBarStyle: "default",
  },
};

export const viewport = {
  themeColor: "#FDFBF7",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>
        {children}
        <LanguageRuntime />
        <PwaRuntime />
        <ReminderRuntime />
        <style id="seasonal-greeting-style">#seasonal-greeting{position:relative;z-index:2147483000;display:block;box-sizing:border-box;width:100%;padding:12px 46px 12px 16px;text-align:center;color:#fff;background:linear-gradient(110deg,#fdfbf7,#b78b66,#fdfbf7);font:600 14px/1.45 system-ui,sans-serif;box-shadow:0 5px 22px rgba(0,0,0,.18)}#seasonal-greeting strong{font-size:clamp(15px,2.4vw,19px)}#seasonal-greeting .seasonal-sub{display:block;font-size:12px;opacity:.9;margin-top:2px}#seasonal-greeting button{position:absolute;right:12px;top:50%;transform:translateY(-50%);width:30px;height:30px;border:1px solid #ffffff88;border-radius:50%;background:#0002;color:white;font-size:20px}</style><script id="seasonal-greeting-script" dangerouslySetInnerHTML={{__html:"(()=>{const t=Date.now();let h=\"\",s=\"\";if(t>=Date.UTC(2026,11,25)&&t<Date.UTC(2026,11,26)){h=\"🎄 Joyeux Noël !\";s=\"Toute l’équipe de Naya vous souhaite de merveilleuses fêtes.\"}else if(t>=Date.UTC(2026,11,31)&&t<Date.UTC(2027,0,6)){h=\"✨ Bonne année 2027 !\";s=\"Naya vous souhaite une année pleine de réussite.\"}if(!h)return;const f=()=>{if(document.getElementById(\"seasonal-greeting\"))return;const e=document.createElement(\"aside\");e.id=\"seasonal-greeting\";e.setAttribute(\"role\",\"status\");e.innerHTML=\"<strong></strong><span class='seasonal-sub'></span><button type='button' aria-label='Fermer'>×</button>\";e.querySelector(\"strong\").textContent=h;e.querySelector(\".seasonal-sub\").textContent=s;e.querySelector(\"button\").onclick=()=>e.remove();document.body.prepend(e)};document.body?f():document.addEventListener(\"DOMContentLoaded\",f,{once:true})})();"}} />"}} /></body>
    </html>
  );
}
