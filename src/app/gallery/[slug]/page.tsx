import Image from 'next/image';
import { notFound } from 'next/navigation';
import { projects } from '@/lib/projects';

export async function generateStaticParams() {
  return projects.map(p => ({ slug: p.slug }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const project = projects.find(p => p.slug === slug);
  if (!project) notFound();

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">{project.title}</h1>
      <p className="text-gray-600">{project.description}</p>

      <div className="grid items-start gap-6 sm:grid-cols-2">
        {project.images.map((image) => (
          <Image
            key={image.src}
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes="(min-width: 640px) 50vw, 100vw"
            className="h-auto w-full rounded-xl"
          />
        ))}
      </div>
    </div>
  );
}
