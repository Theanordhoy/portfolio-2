import Image from "next/image";
import Link from "next/link";

type ProjectCardProps = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  href: string;
};

export function ProjectCard({
  title,
  description,
  image,
  imageAlt,
  href,
}: ProjectCardProps) {
  return (
    <li className="w-full sm:w-md">
      <Link
        href={href}
        className="block rounded-lg h-full bg-primary-800 p-4 transition hover:-translate-y-1 hover:scale-105"
      >
        <Image
          src={image}
          alt={imageAlt}
          width={400}
          height={228}
          className="aspect-video w-full object-cover object-top"
        />
        <div className="mt-4">
          <h3 className="text-lg font-semibold">{title}</h3>
          <p className="mt-2 line-clamp-2">{description}</p>
        </div>
      </Link>
    </li>
  );
}
