import type { Project } from "@/lib/projects";

export function ProjectArt({ project, large = false, view = 0 }: { project: Project; large?: boolean; view?: number }) {
  return (
    <div className={`project-art art-${project.accent} art-view-${view % 3} ${large ? "project-art-large" : ""}`} aria-hidden="true">
      {project.preview === "commerce" && (
        <div className="mock-window">
          <div className="mock-sidebar"><i /><i /><i /><i /></div>
          <div className="mock-content">
            <div className="mock-top"><b /><span /></div>
            <div className="metric-row"><i /><i /><i /></div>
            <div className="table-lines"><span /><span /><span /><span /></div>
          </div>
        </div>
      )}
      {project.preview === "analytics" && (
        <div className="analytics-shell">
          <div className="analytics-copy"><i /><b /><span /><span /></div>
          <div className="chart"><i /><i /><i /><i /><i /><i /></div>
        </div>
      )}
      {project.preview === "mobile" && (
        <div className="phones">
          <div className="phone phone-back"><i /><b /><span /><span /><span /></div>
          <div className="phone phone-front"><i /><b /><span /><span /><em /></div>
        </div>
      )}
    </div>
  );
}
