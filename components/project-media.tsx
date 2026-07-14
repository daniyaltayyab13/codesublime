import Image from "next/image";
import { ProjectArt } from "@/components/project-art";
import type { Project, ProjectImage } from "@/lib/projects";

export function ProjectMedia({ project, image, index }: { project: Project; image: ProjectImage; index: number }) {
  return (
    <figure className="project-media">
      {image.src ? (
        <div className="project-media-image">
          <Image src={image.src} alt={image.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1280px) 92vw, 1180px" quality={94} />
        </div>
      ) : (
        <ProjectArt project={project} large view={index} />
      )}
      {image.caption && <figcaption>{String(index + 1).padStart(2, "0")} / {image.caption}</figcaption>}
    </figure>
  );
}
