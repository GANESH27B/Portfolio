import Image from "next/image";
import Link from "next/link";
import { AnimatedSection } from "@/components/AnimatedSection";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    id: "attendance-system",
    title: "Offline & Online Attendance System",
    description: "A comprehensive attendance solution for both web and mobile, featuring seamless online-offline data synchronization.",
    technologies: ["React.js", "Node.js", "MySQL", "React Native", "SQLite"],
    link: "https://offlineattendance.vercel.app/login",
  },
  {
    id: "ai-chatbot",
    title: "AI Chatbot Application",
    description: "An intelligent chatbot built with an advanced web stack and integrated with the OpenRouter AI API for natural language processing.",
    technologies: ["React.js", "Node.js", "Tailwind CSS", "MongoDB"],
    link: "#",
  },
  {
    id: "portfolio-website",
    title: "Portfolio Website",
    description: "A personal portfolio website to showcase my skills and projects, built with Next.js and Tailwind CSS.",
    technologies: ["Next.js", "React", "Tailwind CSS", "TypeScript"],
    link: "#",
  }
];

export default function ProjectsSection() {
  const projectImages = PlaceHolderImages.filter(p => projects.some(proj => proj.id === p.id));
  
  return (
    <AnimatedSection id="projects" className="bg-muted/50">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          My Projects
        </h2>
        <p className="mt-4 text-center text-lg text-foreground/80">
          A glimpse into my development work.
        </p>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => {
            const image = projectImages.find(img => img.id === project.id);
            return (
              <Card key={project.title} className="flex flex-col overflow-hidden transform transition-transform duration-300 hover:shadow-xl hover:-translate-y-2">
                {image && (
                  <Image
                    src={image.imageUrl}
                    alt={image.description}
                    width={600}
                    height={400}
                    className="w-full object-cover aspect-[3/2]"
                    data-ai-hint={image.imageHint}
                  />
                )}
                <CardHeader>
                  <CardTitle className="font-headline">{project.title}</CardTitle>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary" className="bg-yellow-100 text-yellow-800">{tech}</Badge>
                    ))}
                  </div>
                </CardContent>
                <CardFooter>
                  <Button asChild variant="outline">
                    <Link href={project.link} target="_blank" aria-label={`View project: ${project.title}`}>
                      View Project <ExternalLink className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}