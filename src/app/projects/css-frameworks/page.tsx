import { ProjectDetail } from "@/app/components/features/ProjectDetail";

export default function SemesterProject() {
  return (
    <ProjectDetail
      title="CSS Frameworks | CIRCL"
      image="/css-frameworks-homepage.jpg"
      imageAlt="CIRCL login page"
      description="CIRCL is a front-end prototype of a social media application. Built as part of the Noroff Frontend Development CSS Frameworks course. The focus of the project was designing and building a responsive user interface with Tailwind CSS. The pages are static, so forms and buttons navigate between pages without any functionality."
      features={[
        "Log in page with a styled form",
        "Profile with avatar, bio, followers/following, follow and message buttons and list of posts",
        "Feed page with posts and a search bar, sort options and a create post form",
        "Responsive layout for mobile, tablet and desktop",
      ]}
      builtWith="The application is built with HTML, Tailwind CSS, JavaScript. Deployed on Vercel."
      liveUrl="https://css-frameworks-dun.vercel.app"
      repoUrl="https://github.com/Theanordhoy/css-frameworks/blob/main/README.md"
    />
  );
}
