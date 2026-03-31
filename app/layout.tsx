import Navbar from "@/components/Share/Navbar";
import AuthProvider from "@/context/AuthProvider";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});


export default function RootLayout({ children }: any) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <body>
         <Navbar/>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}