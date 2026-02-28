import Header from "../global/Header";

const AboutSection = () => {
  return (
    <section className="py-24 px-6">
      <div className="max-w-3xl mx-auto space-y-6">
        <h2 className="text-3xl font-semibold">Om meg</h2>
        <p className="text-muted-foreground leading-relaxed">
          Overgangen fra boredekk til utvikling har gitt meg et solid fundament
          i samarbeid, ansvar og problemløsning under press. I dag jobber jeg
          med web- og fullstack-utvikling, med rundt tre års praktisk erfaring
          fra både læretid og egne produksjonsprosjekter. Ved siden av studier
          og jobb utvikler jeg Mathopen Kattepensjonat – en løsning jeg har
          bygget og driftet fra idé til produksjon.
        </p>

        <p className="text-muted-foreground leading-relaxed">
          Jeg trives med å utvikle løsninger som faktisk blir brukt, og
          utforsker for tiden teknologier som C#, Docker, Java og skybaserte
          plattformer.
        </p>
      </div>
    </section>
  );
};

export default AboutSection;
