"use client";

import { skillCategories } from "@/data/skills";
import { ui } from "@/data/ui";
import { useLocale } from "@/components/providers/locale-provider";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/animations/reveal";
import { TechIcon } from "@/components/ui/tech-icon";

const allSkills = skillCategories.flatMap((category) => category.skills);

function SkillIcon({ name }: { name: string }) {
  return (
    <div
      title={name}
      aria-label={name}
      role="img"
      className="shrink-0 text-accent transition-all duration-300 hover:scale-125 hover:text-accent-2"
    >
      <TechIcon name={name} className="h-8 w-8 sm:h-9 sm:w-9" />
    </div>
  );
}

export function Skills() {
  const { t } = useLocale();
  const group = allSkills.map((skill) => <SkillIcon key={skill} name={skill} />);

  return (
    <section id="skills" className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={t(ui.skills.eyebrow)}
          title={t(ui.skills.title)}
          description={t(ui.skills.note)}
        />
      </div>

      {/* Single full-width auto-scrolling line of bare icons (hover to pause) */}
      <Reveal>
        <div className="marquee py-2">
          <div
            className="marquee-track"
            style={{ "--marquee-duration": "36s", "--marquee-gap": "3rem" } as React.CSSProperties}
          >
            <div className="marquee-group">{group}</div>
            {/* Duplicate makes the loop seamless; hidden from AT and reduced motion. */}
            <div className="marquee-group" aria-hidden="true">
              {group}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
