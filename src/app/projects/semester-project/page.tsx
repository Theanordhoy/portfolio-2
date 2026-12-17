import { ProjectDetail } from "@/app/components/features/ProjectDetail";

export default function SemesterProject() {
  return (
    <ProjectDetail
      title="Semester Project 2 | Valora House"
      image="/semester-project-homepage.jpg"
      imageAlt="Valora House homepage"
      description="Valora House is an auction web application built as part of the Noroff Frontend Development Semester Project 2 Visitors can browse, search and view listings without logging in Registered users can create listings, place bids and keep track of their activity."
      features={[
        "Browse, search and view auction listings",
        "Register and log in with a @stud.noroff.no email",
        "Create and edit your own listing",
        "Place bids using virtual credits",
        "Profile page showing credits, listings, bids and wins",
      ]}
      builtWith="The application is built with HTML, Tailwind CSS, vanilla JavaScript and the Noroff API. Deployed on GitHub Pages."
      liveUrl="https://emifos.github.io/Semester-Project-2/"
      repoUrl="https://github.com/emifos/Semester-Project-2/blob/main/README.md"
    />
  );
}
