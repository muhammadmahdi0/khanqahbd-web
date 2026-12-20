import type { Metadata } from "next";
import { Amiri, Hind_Siliguri, Poppins } from "next/font/google";
import "./globals.css";
import { Header, PlayerProvider } from "@/components/chrome";
import Footer from "@/components/footer";
import { SITE } from "@/lib/site";

const poppins = Poppins({ subsets:["latin"], weight:["400","500","600","700","800"], variable:"--font-poppins", display:"swap" });
const hind = Hind_Siliguri({ subsets:["bengali","latin"], weight:["400","500","600","700"], variable:"--font-hind", display:"swap" });
const amiri = Amiri({ subsets:["arabic","latin"], weight:["400","700"], variable:"--font-amiri", display:"swap" });

export const metadata: Metadata = {
  title: { default: "KhanqahBD — Hazrat Maulana Shah Abdul Matin Bin Hussain Sahib (db)", template: "%s | KhanqahBD" },
  description: "Bayan, live majlis, kobita, books and posters of Hazrat Maulana Shah Abdul Matin Bin Hussain Sahib (db), Khanqah Imdadia Ashrafia Akhtaria, Dhaka.",
  metadataBase: new URL("https://khanqahbd.com"),
  openGraph: { title:"KhanqahBD", description:SITE.hazrat, type:"website", images:[SITE.banner2] },
  twitter: { card:"summary_large_image", title:"KhanqahBD", description:SITE.hazrat, images:[SITE.banner2] },
};
export const viewport = { themeColor: "#132232", width:"device-width", initialScale:1, viewportFit:"cover" as const };

export default function RootLayout({children}:{children:React.ReactNode}){
  return <html lang="en" suppressHydrationWarning className={`${poppins.variable} ${hind.variable} ${amiri.variable}`}>
    <body>
      <script dangerouslySetInnerHTML={{__html:`try{var t=localStorage.getItem('khanqah-theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}`}}/>
      <PlayerProvider>
        <Header/>
        <main className="mx-auto w-full max-w-[1400px] px-3 pb-10 sm:px-5 lg:px-8">{children}</main>
        <Footer/>
      </PlayerProvider>
    </body>
  </html>;
}
