import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CopyProjectLink } from "@/components/CopyProjectLink";
import { projects } from "@/lib/projects";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

function getProject(slug: string) {
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return project;
}

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  return { title: project.title, description: project.description };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  return (
    <article className="shell project-page">
      <Link href="/" className="text-link gallery-return">Back to gallery</Link>
      <div className="project-intro">
        <div>
          <h1>{project.title}</h1>
          <p>{project.description}</p>
        </div>
        <CopyProjectLink />
      </div>

      <div className="project-photos">
        {project.images.map((image, index) => (
          <Image
            key={image.src}
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes="(min-width: 80rem) 605px, (min-width: 48rem) 50vw, 100vw"
            loading={index === 0 ? "eager" : undefined}
          />
        ))}
      </div>
    </article>
  );
}
