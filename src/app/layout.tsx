import "./globals.css";
import Navbar from "@/components/Navbar";
import Providers from "./providers";
import { Toaster } from "react-hot-toast";
import Footer from "@/components/Footer";
import AppWrapper from "@/components/AppWrapper";


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>
<AppWrapper>


            <Navbar />
            <Toaster position="top-right" />
            <main className="min-h-screen">{children}</main>
            <Footer />
</AppWrapper>

        </Providers>
      </body>
    </html>
  );
}