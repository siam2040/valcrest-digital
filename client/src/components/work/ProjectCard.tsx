import { useRef, type MouseEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/projects";
import { useTransition } from "../fx/Transition";
import ProjectCover from "./ProjectCover";

interface ProjectCardProps {
  project: Project;
  index: number;
  className?: string;
}

/** A case-study tile. Clicking it expands the cover into the project page. */
export default function ProjectCard({ project, index, className = "" }: ProjectCardProps) {
  const { fly } = useTransition();
  const media = useRef<HTMLDivElement>(null);

  const open = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    if (media.current) fly(project.slug, media.current);
  };

  return (
    <a href={`/work/${project.slug}`} className={`pcard ${className}`} onClick={open} data-cursor="View" data-rv="up">
      <div className="pcard__media" ref={media}>
        <div className="pcard__zoom">
          <ProjectCover project={project} />
        </div>
      </div>
      <div className="pcard__meta">
        <span className="pcard__idx">{String(index + 1).padStart(2, "0")}</span>
        <h3 className="pcard__name">{project.name}</h3>
        <span className="pcard__disc">{project.discipline}</span>
        <span className="pcard__year">{project.year}</span>
        <span className="pcard__arrow" aria-hidden="true">
          <ArrowUpRight size={18} strokeWidth={1.75} />
        </span>
      </div>
    </a>
  );
}
