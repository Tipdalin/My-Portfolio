import type { ComponentType } from "react";
import {
  SiArgo,
  SiCss,
  SiDocker,
  SiGit,
  SiGithub,
  SiHelm,
  SiHtml5,
  SiJavascript,
  SiJenkins,
  SiKubernetes,
  SiMysql,
  SiNextdotjs,
  SiOpenjdk,
  SiPostgresql,
  SiPython,
  SiReact,
  SiSpringboot,
  SiTailwindcss,
  SiTypescript,
} from "@icons-pack/react-simple-icons";
import {
  Brain,
  BrainCircuit,
  CodeXml,
  FileSearch,
  MessageSquareText,
  Network,
  Webhook,
} from "lucide-react";

type IconComponent = ComponentType<{ className?: string }>;

/**
 * Real brand logos (Simple Icons) for products and languages; lucide glyphs
 * for concepts that have no logo (REST, RAG, embeddings, …). Unknown skills
 * fall back to a code icon, so adding a new skill in data/skills.ts never
 * breaks. Icons inherit currentColor, so they follow the design tokens.
 */
const techIcons: Record<string, IconComponent> = {
  // Brand logos
  HTML: SiHtml5,
  CSS: SiCss,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  React: SiReact,
  "Next.js": SiNextdotjs,
  "Tailwind CSS": SiTailwindcss,
  Java: SiOpenjdk,
  "Spring Boot": SiSpringboot,
  PostgreSQL: SiPostgresql,
  MySQL: SiMysql,
  Git: SiGit,
  GitHub: SiGithub,
  Docker: SiDocker,
  Kubernetes: SiKubernetes,
  Jenkins: SiJenkins,
  Helm: SiHelm,
  "Argo CD": SiArgo,
  Python: SiPython,
  // Concepts (no official logo)
  "REST APIs": Webhook,
  "LLM APIs": Brain,
  "RAG Pipelines": FileSearch,
  "Vector Databases": Network,
  Embeddings: BrainCircuit,
  "Prompt Engineering": MessageSquareText,
};

export function TechIcon({ name, className }: { name: string; className?: string }) {
  const Icon = techIcons[name] ?? CodeXml;
  return <Icon className={className} aria-hidden />;
}
