import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowRight, Code, Sparkles, User, Briefcase, Star, AppWindow } from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";
import { Github, Linkedin, Twitter } from "lucide-react";

export default function HeroSection() {
  const profilePic = PlaceHolderImages.find(p => p.id === "profile-picture");

  return (
    <AnimatedSection
      id="home"
      className="relative overflow-hidden pt-16 pb-24 sm:pt-24 sm:pb-32"
    >
      <div className="absolute inset-0 -z-10 bg-background">
        <div 
          className="absolute inset-0 bg-repeat" 
          style={{backgroundImage: 'url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMCIgaGVpZ2h0PSIzMCI+PHJlY3Qgd2lkdGg9IjMwIiBoZWlnaHQ9IjMwIiBmaWxsPSJ0cmFuc3BhcmVudCIvPjxyZWN0IHdpZHRoPSIxIiBoZWlnaHQ9IjEiIHg9IjE1IiB5PSIxNSIgZmlsbD0iaHNsKDQ4IDEwMCUgOTMpIi8+PC9zdmc+")'}}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-l from-background via-background/50 to-transparent"></div>
      </div>
      
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center mb-8">
            <div className="rounded-full border border-border bg-card/80 px-4 py-2 text-sm font-medium flex items-center gap-2 backdrop-blur-sm">
                <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
                Available for new projects
            </div>
        </div>
        
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div className="text-center lg:text-left">
            <p className="font-medium text-foreground/70">Hello, I'm</p>
            <h1 className="mt-2 font-headline text-5xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              Bommidi <br />
              <span className="relative inline-block text-primary">
                Ganesh
                <svg className="absolute -bottom-1 left-0 w-full h-2" viewBox="0 0 100 8" preserveAspectRatio="none">
                  <path d="M5 5 C 30 1, 70 1, 95 5" stroke="hsl(var(--primary))" strokeWidth="2" fill="none" strokeLinecap="round" />
                </svg>
              </span>
            </h1>
            <div className="mt-6 flex items-center justify-center lg:justify-start gap-2 font-medium text-foreground/90">
                <div className="h-[2px] w-8 bg-primary"></div>
                <p>Full-Stack Web Developer</p>
            </div>

            <p className="mt-6 max-w-xl mx-auto lg:mx-0 text-lg text-foreground/70">
              Building modern, efficient, and user-friendly web applications that make a difference. Let's create something amazing together.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Button asChild size="lg" className="w-full sm:w-auto rounded-full">
                <Link href="#projects">View Projects <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="w-full sm:w-auto rounded-full">
                <Link href="#contact">
                  Let's Talk
                </Link>
              </Button>
            </div>
            <div className="mt-10 flex justify-center lg:justify-start gap-4">
              <Button asChild variant="ghost" size="icon">
                <Link href="#" target="_blank" aria-label="Github">
                  <Github />
                </Link>
              </Button>
              <Button asChild variant="ghost" size="icon">
                <Link href="#" target="_blank" aria-label="LinkedIn">
                  <Linkedin />
                </Link>
              </Button>
               <Button asChild variant="ghost" size="icon">
                <Link href="#" target="_blank" aria-label="Twitter">
                  <Twitter />
                </Link>
              </Button>
            </div>
          </div>
          
          <div className="relative flex justify-center lg:justify-end">
            <div className="absolute bottom-16 -right-4 z-10">
                <div className="rounded-full border border-border bg-card/80 px-4 py-2 text-sm font-medium flex items-center gap-2 backdrop-blur-sm shadow-lg">
                    <Star className="h-4 w-4 text-primary" />
                    Experience <span className="font-bold">1+ Years</span>
                </div>
            </div>
             <div className="absolute bottom-0 left-0 z-10">
                <div className="rounded-lg border border-border bg-card/80 p-3 text-sm font-medium flex items-center gap-3 backdrop-blur-sm shadow-lg">
                    <AppWindow className="h-6 w-6 text-primary" />
                    <div>
                        <p className="font-bold">Web & Mobile</p>
                        <p className="text-xs text-foreground/70">App Designer</p>
                    </div>
                </div>
            </div>
             <div className="absolute top-12 left-8 z-10">
                <div className="rounded-full p-2 border border-border bg-card/80 backdrop-blur-sm shadow-lg">
                   <Code className="h-5 w-5 text-primary" />
                </div>
            </div>

            {profilePic && (
              <div className="relative w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] lg:w-[450px] lg:h-[450px]">
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-yellow-300 to-orange-400 opacity-80 blur-3xl"></div>
                <div className="relative rounded-full aspect-square overflow-hidden border-4 border-background shadow-2xl">
                    <Image
                      src={profilePic.imageUrl}
                      alt={profilePic.description}
                      fill
                      priority
                      className="object-cover"
                      data-ai-hint={profilePic.imageHint}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 450px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}