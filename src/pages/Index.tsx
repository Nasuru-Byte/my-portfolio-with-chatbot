import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Mohammed Nasurudeen | Full-Stack Web Developer</title>
        <meta 
          name="description" 
          content="Mohammed Nasurudeen is a passionate full-stack web developer building modern, responsive, and user-friendly web applications with React, TypeScript, and Node.js." 
        />
        <meta name="keywords" content="Mohammed Nasurudeen, Full-Stack Developer, React Developer, Web Developer, TypeScript, Node.js" />
        <link rel="canonical" href="https://mohammednasurudeen.com" />
      </Helmet>
      
      <div className="min-h-screen bg-background">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Contact />
        </main>
        <Footer />
        <ChatWidget />
      </div>
    </>
  );
};

export default Index;
