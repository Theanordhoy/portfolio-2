import Image from "next/image";

export default function Home() {
  return (
    <div>
      <section className="flex justify-center items-center gap-10 my-60">
        <div className="flex flex-col gap-6 items-center">
          <h1 className="text-primary-400 text-6xl font-semibold text-center">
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
      <section className="flex flex-col gap-4 items-center max-w-6xl mx-auto">
        <div className="bg-linear-to-r from-primary-600 to-accent-500 h-1 w-full" />
        <h2 id="about" className="text-2xl">
          About me
        </h2>
        <p>
          Hi, I’m Thea. A registered nurse transitioning into the tech field.
          After several years in healthcare I discovered how much I enjoy
          creating intuitive, visual and user-friendly digital experiences. I’m
          currently learning front-end development and looking for opportunities
          to grow my skills and contribute to meaningful projects.
        </p>
      </section>
      <section className="flex flex-col gap-4 items-center max-w-6xl mx-auto">
        <div className="bg-linear-to-r from-primary-600 to-accent-500 h-1 w-full" />
        <h2 id="projects" className="text-2xl">
          Projects
        </h2>
      </section>
      <section className="flex flex-col gap-4 items-center max-w-6xl mx-auto">
        <div className="bg-linear-to-r from-primary-600 to-accent-500 h-1 w-full" />
        <h2 id="contact" className="text-2xl">
          Contact me
        </h2>
      </section>
    </div>
  );
}
