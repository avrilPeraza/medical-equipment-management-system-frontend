import type { Metadata } from "next";
import "./globals.css";
import { Urbanist } from "next/font/google";
import { SessionProvider } from "next-auth/react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { auth } from "../../auth";

/*const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});*/

const urbanist = Urbanist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "MediTracker",
  icons:'/logoMediTracker.ico'
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  const session = await auth();

  return(
    <SessionProvider session={session}>
      <html lang="en">
      <body className={urbanist.className}>
          <Navbar />
          <main>
            {children}
          </main>   
          <Footer/>
      </body>
    </html> 
    </SessionProvider>
  )
}
