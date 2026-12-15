const skillGroups = [
  {
    skills: ["HTML", "CSS", "JavaScript", "TypeScript"],
    textColor: "text-accent-200",
  },
  {
    skills: ["React", "Next.js", "Tailwind CSS"],
    textColor: "text-mint-200",
  },
  {
    skills: ["Git", "GitHub", "VS Code", "Figma", "Vercel"],
    textColor: "text-primary-200",
  },
];

export function Skills() {
  return (
    <ul className="flex flex-wrap justify-center gap-4">
      {skillGroups.map((group) =>
        group.skills.flatMap((skill) => (
          <li
            key={skill}
            className={`rounded-lg bg-primary-800 py-2 px-4 text-center ${group.textColor}`}
          >
            {skill}
          </li>
        ))
      )}
    </ul>
  );
}
