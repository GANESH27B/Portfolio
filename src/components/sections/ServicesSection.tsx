import { AnimatedSection } from "@/components/AnimatedSection";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { LayoutTemplate, Palette, CodeXml, PlugZap, Smartphone } from "lucide-react";

const services = [
  {
    title: "Web Design",
    description: "Creating visually stunning and intuitive website layouts that provide a great user experience.",
    icon: <LayoutTemplate className="h-10 w-10 text-primary" />,
  },
  {
    title: "UI/UX Design",
    description: "Designing user-centric interfaces that are both beautiful and easy to navigate.",
    icon: <Palette className="h-10 w-10 text-primary" />,
  },
  {
    title: "Full-Stack Web Development",
    description: "Building robust, end-to-end web applications with clean code and modern architecture.",
    icon: <CodeXml className="h-10 w-10 text-primary" />,
  },
  {
    title: "API Integration",
    description: "Seamlessly connecting your applications with third-party services and APIs.",
    icon: <PlugZap className="h-10 w-10 text-primary" />,
  },
  {
    title: "Mobile Web App Development",
    description: "Developing responsive and performant web applications that feel native on mobile devices.",
    icon: <Smartphone className="h-10 w-10 text-primary" />,
  },
];

export default function ServicesSection() {
  return (
    <AnimatedSection id="services">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          What I Offer
        </h2>
        <p className="mt-4 text-center text-lg text-foreground/80">
          Crafting digital solutions from concept to completion.
        </p>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Card key={service.title} className="flex flex-col text-center items-center transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl">
              <CardHeader>
                {service.icon}
                <CardTitle className="font-headline mt-4">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription>{service.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
