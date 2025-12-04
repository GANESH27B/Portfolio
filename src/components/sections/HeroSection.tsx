import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowRight, Github, Linkedin, Twitter } from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";

export default function HeroSection() {
  const profilePic = PlaceHolderImages.find(p => p.id === "profile-picture");

  const socialLinks = [
    { name: "GitHub", icon: <Github className="h-5 w-5" />, href: "#" },
    { name: "LinkedIn", icon: <Linkedin className="h-5 w-5" />, href: "#" },
    { name: "Twitter", icon: <Twitter className="h-5 w-5" />, href: "#" },
  ];

  return (
    <AnimatedSection
      id="home"
      className="relative overflow-hidden bg-background"
    >
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 h-full w-full bg-[radial-gradient(circle_farthest-side_at_0%_0%,_rgba(102,211,250,0.15),_rgba(255,255,255,0))]"></div>
        <div className="absolute bottom-0 right-0 h-full w-full bg-[radial-gradient(circle_farthest-side_at_100%_100%,_rgba(103,58,183,0.15),_rgba(255,255,255,0))]"></div>
      </div>
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div className="text-center lg:text-left">
            <p className="font-medium text-primary">Hello, I'm</p>
            <h1 className="mt-2 font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Bommidi Ganesh
            </h1>
            <p className="mt-4 text-lg font-medium text-foreground/80">
              Full-Stack Web Developer & Designer
            </p>
            <p className="mt-6 max-w-xl mx-auto lg:mx-0 text-lg text-foreground/70">
              I specialize in creating modern, efficient, and user-friendly web and mobile applications.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 lg:justify-start">
              <Button asChild size="lg" className="w-full sm:w-auto bg-accent hover:bg-accent/90 text-accent-foreground">
                <Link href="#projects">View My Work</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
                <Link href="#contact">
                  Get in Touch <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="mt-10 flex justify-center lg:justify-start items-center gap-4">
               <p className="text-sm font-medium text-foreground/60">Follow me on:</p>
               <div className="flex gap-2">
                {socialLinks.map((social) => (
                    <Button asChild key={social.name} variant="ghost" size="icon">
                      <Link href={social.href} target="_blank" aria-label={social.name}>
                        {social.icon}
                      </Link>
                    </Button>
                  ))}
               </div>
            </div>
          </div>
          <div className="flex justify-center lg:justify-end">
            {profilePic && (
              <div className="relative w-[300px] h-[300px] sm:w-[400px] sm:h-[400px]">
                <div className="absolute -inset-2.5 rounded-full bg-gradient-to-r from-primary to-accent opacity-20 blur-3xl"></div>
                <div className="relative rounded-full aspect-square overflow-hidden border-4 border-background shadow-2xl">
                    <Image
                      src={profilePic.imageUrl}
                      alt={profilePic.description}
                      fill
                      priority
                      className="object-cover"
                      data-ai-hint={profilePic.imageHint}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                </div>
                <div className="absolute bottom-4 -left-4 w-24 h-24 bg-primary/20 rounded-full blur-2xl -z-10"></div>
                <div className="absolute top-4 -right-4 w-24 h-24 bg-accent/20 rounded-full blur-2xl -z-10"></div>
              </div>
            )}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
