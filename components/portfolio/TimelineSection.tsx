import { Circle } from "lucide-react";

const EXPERIENCES = [
  {
    title: "Service advisor",
    employer: "Elkjøp Straume",
    period: "2025 - Dags dato",
    description: "",
  },
  {
    title: "IT-utvikler lærling",
    employer: "Effektiv Markedsføring",
    period: "2022-2025",
    description: "",
  },
  {
    title: "Boredekksarbeider",
    employer: "Archer AS",
    period: "2018 - 2020",
    description: "",
  },
];

const EDUCATION = [
  {
    title: "Fagbrev IT-utvikler",
    location: "Effektiv Markedsføring",
    period: "2022 - 2025",
  },
  {
    title: "Privatisteksamen IT-utviklerfaget",
    location: "Vestland fylkeskommune (Privatist)",
    period: "2024",
  },
  {
    title: "Fagbrev boredekksarbeider",
    location: "Archer AS",
    period: "2018 - 2020",
  },
  {
    title: "Brønnteknikk VG2",
    location: "Bergen Maritime VGS",
    period: "2017 - 2018",
  },
  {
    title: "Elektrofag VG1",
    location: "Bergen Maritime VGS",
    period: "2016 - 2017",
  },
];

const TimelineSection = () => {
  return (
    <section className="py-24 px-6">
      <div className="max-w-3xl mx-auto flex flex-wrap justify-between space-y-24">
        <div className="">
          <h2 className="text-3xl font-semibold mb-12">Min karriere</h2>

          <div className="relative border-l pl-8 space-y-12">
            {EXPERIENCES.map((exp, index) => (
              <div key={index} className="relative">
                <Circle className="absolute -left-10 top-6.5 h-4 w-4 bg-green-400 rounded-xl" />
                <p className="text-sm text-muted-foreground">{exp.period}</p>
                <h3 className="text-lg font-medium">{exp.title}</h3>
                <p className="text-sm text-muted-foreground">{exp.employer}</p>
                {exp.description ? (
                  <p className="text-muted-foreground">{exp.description}</p>
                ) : null}
              </div>
            ))}
          </div>
        </div>

        <div className="">
          <h2 className="text-3xl font-semibold mb-12">Min utdanning</h2>

          <div className="relative border-l pl-8 space-y-12">
            {EDUCATION.map((edu, index) => (
              <div key={index} className="relative">
                <Circle className="absolute -left-10 top-6.5 h-4 w-4 bg-green-400 rounded-xl" />
                <p className="text-sm text-muted-foreground">{edu.period}</p>
                <h3 className="text-lg font-medium">{edu.title}</h3>
                <p className="text-sm text-muted-foreground">{edu.location}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;
