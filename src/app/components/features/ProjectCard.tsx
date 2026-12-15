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
    <li>
      <Link href={href}>
        <Image src={image} alt={imageAlt} width={400} height={228} />
        <div>
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
      </Link>
    </li>
  );
}
