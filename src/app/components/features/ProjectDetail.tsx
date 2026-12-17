import Image from "next/image";
import { CopyLinkButton } from "@/app/components/features/CopyLinkButton";
import Link from "next/link";

type ProjectDetailProps = {
  title: string;
  image: string;
  imageAlt: string;
  description: string;
  features: string[];
  builtWith: string;
  liveUrl: string;
  repoUrl: string;
};

const buttonClasses =
  "rounded-lg bg-primary-400 border border-primary-400 px-5 py-2 transition hover:bg-primary-700 cursor-pointer font-semibold";

export function ProjectDetail({
  title,
  image,
  imageAlt,
  description,
  features,
  builtWith,
  liveUrl,
  repoUrl,
}: ProjectDetailProps) {
  return (
    <div className="max-w-5xl lg:mx-auto mx-4 my-20">
      <Link
        href="/#projects"
        className="inline-block mb-4 hover:underline hover:underline-offset-4 hover:decoration-accent-500"
      >
        &larr; Back to homepage
      </Link>
      <div className="bg-primary-800 flex flex-col gap-4 p-6 md:p-12 rounded-lg">
        <div className="flex gap-4 items-center flex-wrap justify-between">
          <h1 className="text-xl font-semibold">{title}</h1>
          <CopyLinkButton />
        </div>
        <Image
          src={image}
          alt={imageAlt}
          width={1000}
          height={563}
          className="aspect-video w-full object-cover object-top"
        />
        <p className="mt-2">{description}</p>
        <section className="my-4">
          <h2 className="text-lg font-semibold">Features</h2>
          <ul className="mt-2 list-disc pl-5 space-y-1">
            {features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </section>
        <p>{builtWith}</p>
        <div className="flex gap-4 flex-wrap mt-4">
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener"
            className={buttonClasses}
          >
            Live site
          </a>
          <a
            href={repoUrl}
            target="_blank"
            rel="noopener"
            className={buttonClasses}
          >
            GitHub README
          </a>
        </div>
      </div>
    </div>
  );
}
