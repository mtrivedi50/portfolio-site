import { useState } from "react";
import ImageGallery, { type Screenshot } from "@/components/ImageGallery";
import { StarCount } from "@/components/StarCount";

export interface ProjectLink {
  label: string;
  url: string;
}

export interface IndividualProjectProps {
  // Selects the per-project color palette defined in index.css.
  id: string;
  name: string;
  type: string;
  description: string;
  tags: string[];
  // The first link is styled as primary, the rest as muted.
  links: ProjectLink[];
  variant: "feature" | "oss";
  logo?: string;
  screenshots?: Screenshot[];
  previewIndex?: number;
  // GitHub "owner/name", used to show a live star count.
  repo?: string;
}

function ProjectIcon({ logo }: { logo?: string }) {
  if (logo) {
    return (
      <div className="project-icon original-logo" aria-hidden="true">
        <img src={logo} alt="" />
      </div>
    );
  }
  return (
    <div className="project-icon icon-tinygpt" aria-hidden="true">
      {Array.from({ length: 9 }, (_, i) => (
        <i key={i} />
      ))}
    </div>
  );
}

export function IndividualProject(props: IndividualProjectProps) {
  const [galleryOpen, setGalleryOpen] = useState(false);
  const screenshots = props.screenshots ?? [];
  const previewIndex = props.previewIndex ?? 0;
  const preview = screenshots[previewIndex];
  const isOss = props.variant === "oss";

  const info = (
    <div className={isOss ? "oss-info" : "feature-info"}>
      <div className="project-heading">
        <ProjectIcon logo={props.logo} />
        <div>
          <h3>{props.name}</h3>
          <p className="project-type">{props.type}</p>
        </div>
        {props.repo && <StarCount repo={props.repo} />}
      </div>
      <p className="description">{props.description}</p>
      <ul className="tags" aria-label="Technologies and skills">
        {props.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
      <div className="project-links">
        {props.links.map((link, i) => (
          <a
            key={link.url}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className={i === 0 ? "project-link" : "project-link muted"}
          >
            {link.label}
          </a>
        ))}
      </div>
    </div>
  );

  const screenshotCount = `${screenshots.length} screenshot${screenshots.length === 1 ? "" : "s"}`;
  const visual = preview && (
    <div className={isOss ? "oss-visual" : "feature-visual"}>
      <button
        type="button"
        className="preview"
        aria-label={`View ${props.name} project screenshots`}
        onClick={() => setGalleryOpen(true)}
      >
        <img src={preview.src} alt={preview.label} loading="lazy" />
        <span className="preview-overlay">View gallery</span>
      </button>
      <div className="visual-caption">
        {!isOss && <span>{preview.label}</span>}
        <button
          className="gallery-link"
          type="button"
          onClick={() => setGalleryOpen(true)}
        >
          {screenshotCount}
        </button>
      </div>
      <ImageGallery
        title={props.name}
        screenshots={screenshots}
        startIndex={previewIndex}
        open={galleryOpen}
        onClose={() => setGalleryOpen(false)}
      />
    </div>
  );

  const classes = [
    isOss ? "oss-card" : "feature",
    !isOss && !preview && "compact",
    props.id,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <article className={classes}>
      {info}
      {visual}
    </article>
  );
}
