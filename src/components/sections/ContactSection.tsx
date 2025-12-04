import { AnimatedSection } from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Github, Linkedin, Mail, Phone } from "lucide-react";
import Link from "next/link";

const contactInfo = [
  {
    icon: <Mail className="h-6 w-6 text-primary" />,
    label: "Email",
    value: "bommidiganesh27@gmail.com",
    href: "mailto:bommidiganesh27@gmail.com",
  },
  {
    icon: <Phone className="h-6 w-6 text-primary" />,
    label: "Phone",
    value: "+91 9705711785",
    href: "tel:+919705711785",
  },
];

const socialLinks = [
  {
    name: "LinkedIn",
    icon: <Linkedin className="h-5 w-5" />,
    href: "https://www.linkedin.com/in/bommidiganesh27/",
  },
  {
    name: "GitHub",
    icon: <Github className="h-5 w-5" />,
    href: "https://github.com/GANESH27B",
  },
];

export default function ContactSection() {
  return (
    <AnimatedSection id="contact">
      <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Get In Touch
          </h2>
          <p className="mt-4 text-lg text-foreground/80">
            Feel free to reach out for collaborations or project inquiries.
          </p>
        </div>
        <Card className="mt-12">
          <CardContent className="p-6 sm:p-10">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              {contactInfo.map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="mt-1 flex-shrink-0">{item.icon}</div>
                  <div>
                    <h3 className="text-lg font-semibold">{item.label}</h3>
                    <a
                      href={item.href}
                      className="text-muted-foreground transition-colors hover:text-primary"
                    >
                      {item.value}
                    </a>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 pt-8 border-t">
              <h3 className="text-center text-lg font-semibold">
                Connect with me
              </h3>
              <div className="mt-6 flex justify-center gap-4">
                {socialLinks.map((social) => (
                  <Button asChild key={social.name} variant="outline" size="icon">
                    <Link href={social.href} target="_blank" aria-label={social.name}>
                      {social.icon}
                    </Link>
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AnimatedSection>
  );
}