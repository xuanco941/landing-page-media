import { HeroGradient } from "@/components/sections/HeroGradient";
import { WhoWeAre } from "@/components/sections/WhoWeAre";
import { TrapezoidStack } from "@/components/sections/TrapezoidStack";
import { JoinTheTeam } from "@/components/sections/JoinTheTeam";
import { AwardMarquee } from "@/components/sections/AwardMarquee";

export default function HomePage() {
  return (
    <>
      <HeroGradient />
      <WhoWeAre />
      <TrapezoidStack />
      <JoinTheTeam />
      <AwardMarquee />
    </>
  );
}
