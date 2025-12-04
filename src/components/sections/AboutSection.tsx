import { AnimatedSection } from "@/components/AnimatedSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap, Briefcase, User } from "lucide-react";

export default function AboutSection() {
  return (
    <AnimatedSection id="about">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          About Me
        </h2>
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="font-headline">My Journey</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-foreground/80">
              <p>
                As a passionate and driven full-stack web developer, I am dedicated to crafting modern, optimized, and user-friendly web applications. My focus is on creating clean UI/UX and building efficient, scalable backend systems.
              </p>
              <p>
                My journey into technology is fueled by a desire to build impactful websites and applications that solve real-world problems. I am constantly learning and adapting to new technologies to stay at the forefront of web development.
              </p>
            </CardContent>
          </Card>
          <div className="space-y-6">
            <Card>
              <CardHeader className="flex flex-row items-center gap-4">
                <User className="h-8 w-8 text-primary" />
                <CardTitle className="font-headline text-lg">Full Name</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Bommidi Ganesh</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center gap-4">
                <GraduationCap className="h-8 w-8 text-primary" />
                <CardTitle className="font-headline text-lg">Education</CardTitle>
              </CardHeader>
              <CardContent>
                <p>B.Tech in ECE, Kalasalingam University (2027)</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center gap-4">
                <Briefcase className="h-8 w-8 text-primary" />
                <CardTitle className="font-headline text-lg">Internship</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Full-Stack Web Dev at Labmentics</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
