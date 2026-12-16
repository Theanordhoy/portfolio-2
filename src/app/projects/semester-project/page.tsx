import Image from "next/image";
import { CopyLinkButton } from "@/app/components/features/CopyLinkButton";

export default function SemesterProject() {
  return (
    <div className="bg-primary-800 max-w-5xl lg:mx-auto mx-4 flex flex-col gap-4 p-6 md:p-12 rounded-lg my-20">
      <div className="flex gap-4 items-center flex-wrap justify-between">
        <h1 className="text-xl font-semibold">
          Semester Project 2 | Valora House
        </h1>
        <CopyLinkButton />
      </div>
      <Image
        src="/semester-project-homepage.jpg"
        alt="Velora house homepage"
        width={500}
        height={300}
        className="aspect-video w-full object-cover object-top"
      />
      <p className="mt-2">
        Velora House is an auction web application built as part of the Noroff
        Frontend Development Semester Project 2. Visitors can browse, search and
        view listings without logging in. Registered users can create listings,
        place bids and keep track of their activity.
      </p>
      <section className="my-4">
        <h2 className="text-lg font-semibold">Features</h2>
        <ul className="mt-2 list-disc list-inside space-y-1">
          <li>Browse, search and view auction listings</li>
          <li>Register and log in with a @stud.noroff.no email</li>
          <li>Create and edit your own listings</li>
          <li>Place bids using virtual credits</li>
          <li>Profile page showing credits, listings, bids and wins</li>
        </ul>
      </section>
      <p>
        The application is built with HTML, Tailwind CSS, vanilla JavaScript and
        the Noroff API. Deployed on GitHub Pages.
      </p>
      <div className="flex gap-4 flex-wrap mt-4">
        <a
          href="https://emifos.github.io/Semester-Project-2/"
          target="_blank"
          rel="noopener"
          className="rounded-lg bg-primary-400 border border-primary-400 px-5 py-2 transition hover:bg-primary-700 cursor-pointer font-semibold"
        >
          Live site
        </a>
        <a
          href="https://github.com/emifos/Semester-Project-2/blob/main/README.md"
          target="_blank"
          rel="noopener"
          className="rounded-lg bg-primary-400 border border-primary-400 px-5 py-2 transition hover:bg-primary-700 cursor-pointer font-semibold"
        >
          GitHub README
        </a>
      </div>
    </div>
  );
}
