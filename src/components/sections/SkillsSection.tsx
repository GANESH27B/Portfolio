import { AnimatedSection } from "@/components/AnimatedSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  CodeXml,
  Braces,
  Server,
  Database,
  TerminalSquare,
  Puzzle,
  Smartphone,
  Workflow,
} from "lucide-react";

const skillCategories = [
  {
    title: "Programming Languages",
    icon: <CodeXml className="h-8 w-8 text-accent" />,
    skills: ["C", "Python", "C++", "DSA"],
  },
  {
    title: "Frontend",
    icon: <Braces className="h-8 w-8 text-accent" />,
    skills: ["HTML", "CSS", "JavaScript", "React.js", "Tailwind CSS"],
  },
  {
    title: "Backend",
    icon: <Server className="h-8 w-8 text-accent" />,
    skills: ["Node.js", "Express.js"],
  },
  {
    title: "Databases",
    icon: <Database className="h-8 w-8 text-accent" />,
    skills: ["MySQL", "MongoDB", "SQLite"],
  },
  {
    title: "Tools",
    icon: <TerminalSquare className="h-8 w-8 text-accent" />,
    skills: ["VS Code", "PyCharm", "Cursor AI", "Trae AI"],
  },
  {
    title: "Other Skills",
    icon: <Puzzle className="h-8 w-8 text-accent" />,
    skills: [
      "REST APIs",
      "Third-party APIs",
      "Cross-platform mobile apps",
      "Problem-solving",
      "Team collaboration"
    ],
  },
];

export default function SkillsSection() {
  return (
    <AnimatedSection id="skills" className="bg-muted/50">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Technical Skills
        </h2>
        <p className="mt-4 text-center text-lg text-foreground/80">
          A collection of technologies I'm proficient with.
        </p>
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category) => (
            <Card key={category.title} className="transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl">
              <CardHeader className="flex flex-row items-center gap-4">
                {category.icon}
                <CardTitle className="font-headline">{category.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full bg-secondary px-3 py-1 text-sm font-medium text-secondary-foreground"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}