import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Hero } from "@/components/sections/Hero";
import { HonorsEducation } from "@/components/sections/HonorsEducation";
import { ProjectArchive } from "@/components/sections/ProjectArchive";
import { SkillsMatrix } from "@/components/sections/SkillsMatrix";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProjects />
      <ProjectArchive />
      <ExperienceTimeline />
      <HonorsEducation />
      <SkillsMatrix />
    </>
  );
}
