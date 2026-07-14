import Image from "next/image";
import type { Project } from "@/lib/projects";

export function ProjectCover({ project }: { project: Project }) {
  const images = project.gallery.slice(0, 3).filter((image) => image.src);

  return (
    <div className={`project-cover art-${project.accent} ${project.format === "desktop" ? "cover-desktop" : ""}`} aria-hidden="true">
      <div className={`cover-devices cover-count-${images.length}`}>
        {images.map((image, index) => (
          <div className={`cover-device cover-device-${index + 1}`} key={image.src}>
            <Image
              src={image.src!}
              alt=""
              fill
              sizes={project.format === "desktop" ? "(max-width: 640px) 92vw, (max-width: 1280px) 82vw, 1120px" : "(max-width: 640px) 36vw, 260px"}
              quality={project.format === "desktop" ? 94 : 85}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
