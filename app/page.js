"use client";

import Header from "./components/sections/Header";
import Hero from "./components/sections/Hero";
import Projects from "./components/sections/Projects";
import Services from "./components/sections/Services";
import Highlights from "./components/sections/Highlights";
import Experience from "./components/sections/Experience";
import Skills from "./components/sections/Skills";
import Contact from "./components/sections/Contact";
import Footer from "./components/sections/Footer";
import { useTheme } from "./hooks/useTheme";

export default function Home() {
  const { darkMode, toggleTheme } = useTheme();

  return (
    <main className="bg-white px-10 md:px-20 lg:px-40 dark:bg-gray-900">
      <Header darkMode={darkMode} onToggleDarkMode={toggleTheme} />
      <Hero />
      <Projects />
      <Services />
      <Highlights />
      <Experience />
      <Skills />
      <Contact />
      <Footer />
    </main>
  );
}
