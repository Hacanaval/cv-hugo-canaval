
import Header from "@/components/Header";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import EducationSection from "@/components/sections/EducationSection";
import CoursesSection from "@/components/sections/CoursesSection";
import ObjectiveSection from "@/components/sections/ObjectiveSection";
import ContactSection from "@/components/sections/ContactSection";

const Index = () => {
  return (
    <div className="site-shell min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <EducationSection />
        <CoursesSection />
        <ObjectiveSection />
        <ContactSection />
      </main>
    </div>
  );
};

export default Index;
