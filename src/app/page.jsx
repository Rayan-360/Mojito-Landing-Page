"use client"
import About from "@/components/About";
import Cocktails from "@/components/Cocktails";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Art from "@/components/Art";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Menu from "@/components/Menu";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
    <main>
      <Navbar/>
      <Hero/>
      <Cocktails/>
      <About/>
      <Art/>
      <Menu/>
      <Contact/>
    </main>
    </>
  );
}
