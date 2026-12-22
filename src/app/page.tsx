import { ScrollProgressBar } from "@/components/ui/ScrollProgressBar";
import CursorDotTrail from "@/components/ui/CursorDotTrail";
import { LumeHeroStage } from "@/components/three/LumeHeroStage";
import { AboutSection } from "@/components/sections/AboutSection";
import { RolesSection } from "@/components/sections/RolesSection";
import { JourneySection } from "@/components/sections/JourneySection";
import { MomentumSection } from "@/components/sections/MomentumSection";
import { FrameworkSection } from "@/components/sections/FrameworkSection";
import { FooterSection } from "@/components/sections/FooterSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--bg-paper)]">
      <ScrollProgressBar />
      <main id="main">
        <LumeHeroStage />
        <AboutSection />
        <RolesSection />
        <JourneySection />
        <MomentumSection />
        <FrameworkSection />
      </main>
      <FooterSection />
      <CursorDotTrail
        color="#2563EB"
        colorInverted="#CCFF00"
        size={10}
        hoverSize={28}
        borderWidth={1.5}
        spring={0.22}
        friction={0.55}
        trailDuration={120}
        transitionSpeed={0.2}
      />
    </div>
  );
}
