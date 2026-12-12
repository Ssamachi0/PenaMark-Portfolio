import { IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "../context/ThemeContext";
import { site } from "../data/site";

const plex = IBM_Plex_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex",
});

const title = `${site.name} | Web, mobile and game developer`;
const description =
  "IT student in San Jose del Monte, Bulacan. I build web and mobile apps with React, and games with Unity.";

export const metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  openGraph: { title, description, url: "/", type: "website" },
  twitter: { card: "summary_large_image" },
};

// Runs before the page paints, so dark mode never flashes white first.
const setTheme = `try{var t=localStorage.getItem("theme");if(t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches)document.documentElement.classList.add("dark")}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={plex.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: setTheme }} />
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
