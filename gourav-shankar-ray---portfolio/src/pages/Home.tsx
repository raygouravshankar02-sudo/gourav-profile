import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { About } from '../components/About';
import { Expertise } from '../components/Expertise';
import { Projects } from '../components/Projects';
import { Process } from '../components/Process';
import { Impact } from '../components/Impact';
import { Contact } from '../components/Contact';
import { Footer } from '../components/Footer';

export function Home() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#0F172A] antialiased selection:bg-[#2563EB]/20 font-sans">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Expertise />
        <Projects />
        <Process />
        <Impact />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
