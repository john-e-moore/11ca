import Image from "next/image";
import Link from "next/link";
import { projects } from "@/lib/projects";

export const metadata = { title: "Gallery | 11 Chair Avenue" };

const statusOrder = { available: 0, sold: 1 };
const galleryProjects = [...projects].sort(
  (a, b) => statusOrder[a.status] - statusOrder[b.status] ||
    a.title.localeCompare(b.title, "en"),
);

export default function Gallery() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Project Gallery</h1>
      <p className="text-gray-600">
        Click a project to see more images.
      </p>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {galleryProjects.map((project) => (
          <Link
            key={project.slug}
            href={`/gallery/${project.slug}`}
            className="group block"
          >
            <div className="relative h-48 overflow-hidden rounded-xl shadow-sm">
              <Image
                src={project.images[0].src}
                alt=""
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform group-hover:scale-105"
              />
            </div>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
              <h2 className="text-lg font-semibold">{project.title}</h2>
              <span
                className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                  project.status === "sold"
                    ? "bg-red-100 text-red-800"
                    : "bg-green-100 text-green-800"
                }`}
              >
                {project.status === "sold" ? "Sold" : "Available"}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
