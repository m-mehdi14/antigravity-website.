import { Syne, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";

const syne = Syne({ 
  subsets: ["latin"], 
  weight: ["700", "800"],
  variable: "--font-syne"
});

const dmSans = DM_Sans({ 
  subsets: ["latin"], 
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-dm-sans"
});

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ["latin"], 
  weight: ["500"],
  variable: "--font-jetbrains-mono"
});

export const metadata = {
  title: "Antigravity | Build Without Limits",
  description: "Antigravity is the zero-compromise framework for teams who ship fast, think bold, and refuse to be held back by infrastructure.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${syne.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}>
      <body>
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
