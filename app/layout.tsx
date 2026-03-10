import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from "./components/Navbar";
import Carousel from "./components/Carousel";
import NumberSection from "./components/NumberSection";
import MainServices from "./components/MainServices";
import AboutSection from "./components/AboutSection";
import TechStack from "./components/TechStack";
import OurWork from "./components/OurWork";
import WhyChooseUs from "./components/WhyChooseUs";
import ContactSection from "./components/ContactSection";
import FloatingButtons from "./components/FloatingButtons";
import Footer from "./components/Footer";
import { Toaster } from "react-hot-toast"; // Import Toaster

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Social Simba Portfolio – Creative Digital Solutions & Web Projects",
  description: "Explore the Social Simba portfolio showcasing innovative web design, digital marketing, and software solutions. See our projects, services, and expertise in action.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {/* Global Toaster for all toast notifications */}
        <Toaster 
          position="top-right"
          toastOptions={{
            success: {
              style: {
                background: "#22c55e", // green for success
                color: "#fff",
                fontWeight: 600,
              },
            },
            error: {
              style: {
                background: "#ef4444", // red for error
                color: "#fff",
                fontWeight: 600,
              },
            },
          }}
        />

        <Navbar />

        <section id="home">
          <Carousel/>
        </section>

        <NumberSection/>
        <MainServices/>
        <AboutSection/>
        <TechStack/>
        <OurWork/>
        <WhyChooseUs/>
        <ContactSection/>
        <Footer/>
        <FloatingButtons />

        {children}
      </body>
    </html>
  );
}