import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import Navbar from "./components/navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Centsible - AI-Powered Budgeting Assistant",
  description:
    "Centsible is your AI-powered budgeting assistant that helps you take control of your finances. With personalized insights, smart recommendations, and seamless integration with your financial accounts, Centsible makes budgeting effortless and effective. Start your journey to financial wellness today with Centsible.",
};

export default function RootLayout({
  children,
  modal,
}: {
  children: React.ReactNode;
  modal?: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar/>
        {children}
        {modal}
        <Toaster position="top-right"/>
      </body>
    </html>
  );
}
