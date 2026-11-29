import { Navbar } from './components/Navbar';
import { HeroAboutStage } from './components/HeroAboutStage';
import { TechStack } from './components/TechStack';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Contact } from './components/Contact';
import { InteractiveFooter } from './components/InteractiveFooter';
import { AskAIWidget } from './components/AskAIWidget';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0e0e0e] text-[#fafafa]">
      <Navbar />
      <main>
        <HeroAboutStage />
        <TechStack />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <InteractiveFooter />
      <AskAIWidget />
    </div>
  );
}
