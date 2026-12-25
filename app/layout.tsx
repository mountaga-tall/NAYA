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

const seasonalBannerScript = `(()=> {
  const now = new Date();
  const year = now.getUTCFullYear();
  const month = now.getUTCMonth();
  const day = now.getUTCDate();
  const isChristmas = month === 11 && day === 25;
  const isNewYear = (month === 11 && day === 31) || (month === 0 && day >= 1 && day <= 5);
  if (!isChristmas && !isNewYear) return;

  const locale = (() => {
    try {
      const saved = localStorage.getItem('naya-locale');
      return saved === 'en' || saved === 'es' ? saved : 'fr';
    } catch { return 'fr'; }
  })();

  const messages = {
    fr: isChristmas
      ? ['🎄 Joyeux Noël !', 'Toute l’équipe de Naya vous souhaite de merveilleuses fêtes.']
      : ['✨ Bonne année 2027 !', 'Naya vous souhaite une année pleine de santé et de sérénité.'],
    en: isChristmas
      ? ['🎄 Merry Christmas!', 'The Naya team wishes you a wonderful holiday season.']
      : ['✨ Happy New Year 2027!', 'Naya wishes you a year filled with health and peace.'],
    es: isChristmas
      ? ['🎄 ¡Feliz Navidad!', 'El equipo de Naya te desea unas fiestas maravillosas.']
      : ['✨ ¡Feliz año nuevo 2027!', 'Naya te desea un año lleno de salud y serenidad.']
  };
  const [heading, subtitle] = messages[locale];

  const show = () => {
    if (document.getElementById('seasonal-greeting')) return;
    const banner = document.createElement('aside');
    banner.id = 'seasonal-greeting';
    banner.setAttribute('role', 'status');
    const title = document.createElement('strong');
    title.textContent = heading;
    const detail = document.createElement('span');
    detail.className = 'seasonal-sub';
    detail.textContent = subtitle;
    const close = document.createElement('button');
    close.type = 'button';
    close.setAttribute('aria-label', locale === 'es' ? 'Cerrar' : locale === 'en' ? 'Close' : 'Fermer');
    close.textContent = '×';
    close.addEventListener('click', () => banner.remove());
    banner.append(title, detail, close);
    document.body.prepend(banner);
  };
  if (document.body) show();
  else document.addEventListener('DOMContentLoaded', show, { once: true });
})();`;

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
        <style id="seasonal-greeting-style">{`
          #seasonal-greeting {
            position: relative;
            z-index: 2147483000;
            display: block;
            box-sizing: border-box;
            width: 100%;
            padding: 12px 46px 12px 16px;
            text-align: center;
            color: #fff;
            background: linear-gradient(110deg, #fdfbf7, #b78b66, #fdfbf7);
            font: 600 14px/1.45 system-ui, sans-serif;
            box-shadow: 0 5px 22px rgba(0,0,0,.18);
          }
          #seasonal-greeting strong { font-size: clamp(15px, 2.4vw, 19px); }
          #seasonal-greeting .seasonal-sub { display:block; font-size:12px; opacity:.9; margin-top:2px; }
          #seasonal-greeting button {
            position:absolute; right:12px; top:50%; transform:translateY(-50%);
            width:30px; height:30px; border:1px solid #ffffff88; border-radius:50%;
            background:#0002; color:white; font-size:20px; cursor:pointer;
          }
        `}</style>
        <script dangerouslySetInnerHTML={{ __html: seasonalBannerScript }} />
      </body>
    </html>
  );
}
