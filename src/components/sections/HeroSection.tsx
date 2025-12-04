import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowRight } from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";

export default function HeroSection() {
  const profilePic = PlaceHolderImages.find(p => p.id === "profile-picture");

  return (
    <AnimatedSection
      id="home"
      className="pt-24 pb-16 sm:pt-32 sm:pb-24 lg:pt-40 lg:pb-32 relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 -z-10 h-full w-full bg-background">
        <div className="absolute bottom-0 left-[-20%] right-0 top-[-10%] h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle_farthest-side,rgba(102,211,250,0.5),rgba(255,255,255,0))]"></div>
        <div className="absolute bottom-0 right-[-20%] top-[-10%] h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle_farthest-side,rgba(103,58,183,0.3),rgba(255,255,255,0))]"></div>
      </div>

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div className="text-center lg:text-left">
            <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Bommidi Ganesh
            </h1>
            <p className="mt-4 text-lg font-medium text-primary">
              Full-Stack Web Developer | Web & Mobile App Designer
            </p>
            <p className="mt-6 text-lg text-foreground/80">
              I am Ganesh, a full-stack web developer and my goal is to build impactful websites and applications.
            </p>
            <div className="mt-10 flex items-center justify-center gap-4 lg:justify-start">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <Link href="#projects">View Projects</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="#contact">
                  Contact Me <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
          <div className="flex justify-center lg:justify-end">
            {profilePic && (
              <div className="relative">
                <div className="absolute -inset-1.5 rounded-full bg-gradient-to-r from-primary to-accent opacity-75 blur"></div>
                <Image
                  src={profilePic.imageUrl}
                  alt={profilePic.description}
                  width={400}
                  height={400}
                  priority
                  className="relative rounded-full aspect-square object-cover shadow-2xl"
                  data-ai-hint={profilePic.imageHint}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
