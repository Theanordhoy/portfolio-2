import Image from "next/image";
import { Skills } from "@/app/components/features/Skills";
import { ProjectCard } from "@/app/components/features/ProjectCard";

export default function Home() {
  return (
    <div className="px-4">
      <section className="flex flex-wrap justify-center items-center gap-10 my-60">
        <div className="flex flex-col gap-6 items-center">
          <h1 className="text-primary-400 text-4xl md:text-6xl font-semibold text-center">
            <span className="block">Thea Nordhøy</span>
            <span className="block">Kristensen</span>
          </h1>
          <p className="text-xl font-body">Frontend developer</p>
        </div>
        <Image
          src="/thea-look-in-camera.jpg"
          alt="Portrait of Thea Nordhøy Kristensen"
          width={350}
          height={350}
          className="rounded-full"
        />
      </section>
      <section className="flex flex-col items-center max-w-6xl mx-auto">
        <div className="bg-linear-to-r from-primary-600 to-accent-500 h-1 w-full" />
        <h2 id="about" className="text-2xl mt-40">
          About me
        </h2>
        <div className="flex flex-col md:flex-row gap-10 items-center mx-auto max-w-4xl text-center mb-40 mt-10">
          <div className="flex flex-col gap-4">
            <p>
              Hi, I’m Thea, a registered nurse transitioning into front-end
              development. After several years in healthcare, I discovered how
              much I enjoy creating intuitive, visual and user-friendly digital
              experiences, so I devided to explore that passion further. I’m
              currently studying front-end development at Noroff.
            </p>
            <p>
              I enjoy working from idea to finished product, from wireframes and
              prototypes in Figma to functional websites built with React,
              Next.js, TypeScript and Tailwind CSS. My background in healthcare
              shapes how I work, I’m calm under pressure, detail-oriented and I
              genuinely care about creating solutions that make sense for real
              people.
            </p>
            <p>
              I’m looking for my first role as a front-end developer, where I
              can keep learning and contribute to meaningful projects. When I’m
              not coding, you’ll probably find me hiking, knitting or reading.
            </p>
          </div>
          <Skills />
        </div>
      </section>
      <section className="flex flex-col gap-4 items-center max-w-6xl mx-auto">
        <div className="bg-linear-to-r from-primary-600 to-accent-500 h-1 w-full" />
        <h2 id="projects" className="text-2xl mt-40">
          Projects
        </h2>
        <ul className="flex flex-wrap w-full gap-8 justify-center mb-40 mt-10">
          <ProjectCard
            title="Semester Project 2 | Velora house"
            description="An auction application that allows registered users to create auction listings, place bids and see their profile."
            image="/semester-project-homepage.jpg"
            imageAlt="Velora house homepage"
            href="/projects/semester-project"
          />
          <ProjectCard
            title="CSS Frameworks | CIRCL"
            description="Social media application with login, feed of posts and profile page."
            image="/css-frameworks-homepage.jpg"
            imageAlt="CIRCL homepage"
            href="/projects/css-frameworks"
          />
          <ProjectCard
            title="JavaScript Frameworks | E&T"
            description="Online shop where you can browse and search for products, view product details and add to cart."
            image="/javascript-frameworks-homepage.jpg"
            imageAlt="E&T homepage"
            href="/projects/javascript-frameworks"
          />
        </ul>
      </section>
      <section className="flex flex-col gap-4 items-center max-w-6xl mx-auto">
        <div className="bg-linear-to-r from-primary-600 to-accent-500 h-1 w-full" />
        <h2 id="contact" className="text-2xl mt-40">
          Contact me
        </h2>
        <div className="flex flex-col bg-primary-800 rounded-lg p-6 md:p-12 gap-6 text-center mb-40 mt-10">
          <p className="text-lg">
            Have a question or an opportunity? I’d love to hear from you.
          </p>
          <div className="flex gap-2 justify-center items-center flex-wrap">
            <span>Email:</span>
            <a
              href="mailto:thea.n.k@hotmail.com"
              className="hover:text-accent-200"
            >
              thea.n.k@hotmail.com
            </a>
          </div>
          <ul className="flex flex-wrap justify-center gap-4">
            <li>
              <a
                href="https://github.com/Theanordhoy"
                target="_blank"
                rel="noopener"
                className="block rounded-lg border border-primary-400 px-5 py-2 transition hover:bg-primary-700"
              >
                GitHub
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/thea-nordhøy-kristensen-909990347"
                target="_blank"
                rel="noopener"
                className="block rounded-lg border border-primary-400 px-5 py-2 transition hover:bg-primary-700"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href="/thea-kristensen-cv.pdf"
                target="_blank"
                rel="noopener"
                className="block rounded-lg border border-primary-400 px-5 py-2 transition hover:bg-primary-700"
              >
                View CV
              </a>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
