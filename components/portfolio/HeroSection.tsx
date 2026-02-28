import Image from "next/image";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-5xl w-full grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight">
            Sebastian Møldrup
          </h1>

          <p className="text-muted-foreground text-lg">
            Boredekksarbeider blitt IT-utvikler som alltid er på jakt etter nye
            utfordringer og muligheter for å vokse som utvikler.
          </p>

          <div>
            <Link
              href="mailto:sebastian.moldrup@gmail.com"
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition font-semibold"
            >
              <Mail className="h-4 w-4" />
              Sebastian.moldrup@gmail.com
            </Link>
            <Link
              href="tel:+4791234567"
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition font-semibold"
            >
              <Phone className="h-4 w-4" />
              +47 413 91 174
            </Link>
          </div>

          <div className="flex gap-4">
            <Link href="#projects">
              <Button>
                Se prosjekter
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <a href="/cv-sebastian-møldrup.pdf" download>
              <Button variant="outline">Last ned CV</Button>
            </a>
          </div>
        </div>

        <div className="relative w-72 h-72 mx-auto">
          <Image
            src="/cv-picture.webp"
            alt="Sebastian Moldrup"
            loading="eager"
            sizes="(max-width: 768px) 100vw, 288px"
            fill
            className="rounded-2xl object-contain border"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
