import Link from "next/link";
import { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  reverse?: boolean;
}

export default function ProjectCard({ project, reverse = false }: ProjectCardProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
      {/* Image Block */}
      <div className={`relative h-[400px] lg:h-[500px] w-full ${reverse ? "order-1 lg:order-2" : ""}`}>
        <img
          src={project.image}
          alt={project.imageAlt || project.title}
          className="absolute inset-0 w-full h-full object-cover rounded-lg border border-divider"
        />
      </div>

      {/* Content Block */}
      <div className={reverse ? "order-2 lg:order-1" : ""}>
        <p className="font-label-caps text-label-caps text-primary tracking-[0.1em] uppercase mb-4 font-semibold">
          {project.category}
        </p>
        <h3 className="font-headline-md text-headline-md text-on-background mb-6">
          {project.title}
        </h3>
        <p className="font-body-md text-body-md text-on-surface-variant mb-6 leading-relaxed">
          {project.description}
        </p>
        <Link
          href={`/projects#${project.slug}`}
          className="inline-flex items-center gap-2 text-primary font-nav-link text-nav-link hover:underline mt-4 font-medium"
        >
          Read the Story
          <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
        </Link>
      </div>
    </div>
  );
}
