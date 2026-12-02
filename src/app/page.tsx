import Image from "next/image";
import Link from "next/link";
import { projects } from "@/lib/projects";

type Project = (typeof projects)[number];

function galleryOrder(project: Project) {
  if (project.slug === "dining-set") return 0;
  return project.status === "available" ? 1 : 2;
}

const [featuredProject, spotlightProject, ...remainingProjects] = [...projects].sort(
  (a, b) => galleryOrder(a) - galleryOrder(b) ||
    a.title.localeCompare(b.title, "en"),
);

function ProjectCard({ project, variant }: {
  project: Project;
  variant?: "featured" | "spotlight";
}) {
  const image = project.images[0];
  const featured = variant === "featured";

  return (
    <Link
      href={`/gallery/${project.slug}`}
      className={variant ? `project-card project-card-${variant}` : "project-card"}
    >
      <div className="project-card-photo">
        <Image
          src={image.src}
          alt=""
          fill
          sizes={featured
            ? "(min-width: 80rem) 810px, (min-width: 48rem) 66vw, 100vw"
            : "(min-width: 80rem) 400px, (min-width: 48rem) 33vw, 50vw"}
          loading={featured ? "eager" : undefined}
          fetchPriority={featured ? "high" : undefined}
        />
      </div>
      <div className="project-card-caption">
        <h3>{project.title}</h3>
        <span className={`project-status ${project.status}`}>
          {project.status === "sold" ? "Sold" : "Available"}
        </span>
      </div>
    </Link>
  );
}

export default function Home() {
  return (
    <>
      <section className="shell gallery" aria-labelledby="gallery-title">
        <div className="gallery-intro">
          <h1 id="gallery-title">Custom Chair Upholstery</h1>
          <p>New life for well-loved chairs, with color and character to make them yours.</p>
        </div>

        <section aria-labelledby="projects-title">
          <h2 id="projects-title" className="section-label">The Gallery</h2>
          <div className="project-grid">
            <ProjectCard project={featuredProject} variant="featured" />
            <ProjectCard project={spotlightProject} variant="spotlight" />
            {remainingProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </section>
      </section>

      <section className="meet-section" aria-labelledby="meet-title">
        <div className="shell meet-content">
          <Image
            src="/images/kristen.jpg"
            alt="Kristen in front of a waterfall"
            width={900}
            height={1200}
            sizes="(min-width: 48rem) 260px, 136px"
            className="meet-photo"
          />
          <div>
            <h2 id="meet-title">Meet Kristen</h2>
            <p>
              Hi!! I’m <strong>Kristen</strong>, the craftswoman behind 11 Chair
              Avenue!
            </p>
            <p>
              A living space that feels both cozy and lively has always been
              important to me. I want to feel homey and cheerful in the place I
              spend most of my time. I love breathing new life into well-loved
              furniture. My specialty is reupholstering chairs. Every project is a
              collaboration; I listen to your vision and use premium fabrics and
              traditional techniques to create heirloom pieces that fit perfectly
              into your space and lifestyle.
            </p>
            <section className="about-contact">
              <h3>Contact</h3>
              <ul>
                <li>
                  <a className="text-link" href="mailto:11chairavenue@gmail.com">
                    11chairavenue@gmail.com
                  </a>
                </li>
                <li>
                  <a
                    className="text-link"
                    href="https://instagram.com/11chairavenue"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    @11chairavenue on Instagram
                  </a>
                </li>
              </ul>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
