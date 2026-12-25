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
      <script id="seasonal-greeting-script" dangerouslySetInnerHTML={{__html:"\n<script id=\"seasonal-greeting-script\">\n(()=>{const now=Date.now(),year=2026,christmasStart=Date.UTC(year,11,25,0),christmasEnd=Date.UTC(year,11,26,0),newYearStart=Date.UTC(year,11,31,0),newYearEnd=Date.UTC(2027,0,6,0);let title=\"\",sub=\"\";\nif(now>=christmasStart&&now<christmasEnd){title=\"🎄 Joyeux Noël !\";sub=\"Toute l’équipe de Naya vous souhaite de merveilleuses fêtes.\"}\nelse if(now>=newYearStart&&now<newYearEnd){title=\"✨ Bonne année 2027 !\";sub=\"Naya vous souhaite une année pleine de réussite et de belles réussites.\"}\nif(!title)return;const show=()=>{if(document.getElementById(\"seasonal-greeting\"))return;const bar=document.createElement(\"aside\");bar.id=\"seasonal-greeting\";bar.setAttribute(\"role\",\"status\");bar.setAttribute(\"aria-label\",title);bar.innerHTML='<strong></strong><span class=\"seasonal-sub\"></span><button class=\"seasonal-close\" type=\"button\" aria-label=\"Fermer la bannière\">×</button>';bar.querySelector(\"strong\").textContent=title;bar.querySelector(\".seasonal-sub\").textContent=sub;bar.querySelector(\"button\").addEventListener(\"click\",()=>bar.remove());document.body.prepend(bar)};if(document.body)show();else document.addEventListener(\"DOMContentLoaded\",show,{once:true})})();\n</script>"}} /></body>
    </html>
  );
}
