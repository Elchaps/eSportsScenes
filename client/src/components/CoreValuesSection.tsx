import { Card } from "@/components/ui/card";
import { Heart, Users, Award, Lightbulb, Zap } from "lucide-react";
import { CircleSymbol, CrossSymbol } from "./PlayStationSymbols";

export default function CoreValuesSection() {
  const values = [
    {
      icon: Heart,
      title: "Fair Play",
      description: "Integrity and respect drive every match.",
      color: "primary"
    },
    {
      icon: Users,
      title: "Unity",
      description: "Bringing players together from all African nations.",
      color: "gold"
    },
    {
      icon: Award,
      title: "Excellence",
      description: "We set a new standard for African esports.",
      color: "primary"
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Pushing boundaries in how competitions are hosted and streamed.",
      color: "gold"
    },
    {
      icon: Zap,
      title: "Empowerment",
      description: "Creating real opportunities for African gamers.",
      color: "primary"
    }
  ];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-card/10 relative overflow-hidden" data-testid="section-core-values">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(187,107,217,0.08),transparent_60%)]"></div>
      <div className="absolute top-0 left-1/2 w-px h-full bg-gradient-to-b from-transparent via-purple/20 to-transparent"></div>
      
      <div className="absolute top-20 left-20 opacity-10">
        <CircleSymbol className="text-gold" size={90} />
      </div>
      <div className="absolute bottom-20 right-20 opacity-10">
        <CrossSymbol className="text-purple" size={85} />
      </div>
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold mb-4 uppercase tracking-tight">
            Core Values
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            The principles that guide every aspect of The Continental Cup
          </p>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((value, index) => (
            <Card 
              key={index}
              data-testid={`card-value-${index}`}
              className={`p-6 bg-card/20 backdrop-blur-md border-2 ${
                value.color === 'primary' ? 'border-primary/40 shadow-lg shadow-primary/5' : 'border-gold/40 shadow-lg shadow-gold/5'
              } hover-elevate active-elevate-2 transition-all duration-300 group relative overflow-hidden`}
            >
              <div className={`absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent ${
                value.color === 'primary' ? 'via-primary/30' : 'via-gold/30'
              } to-transparent`}></div>
              <div className="relative">
                <div className={`inline-flex items-center justify-center p-3 rounded-lg mb-4 ${
                  value.color === 'primary' 
                    ? 'bg-gradient-to-br from-primary/20 via-purple/10 to-primary/20 border border-primary/50 shadow-lg shadow-primary/20' 
                    : 'bg-gradient-to-br from-gold/20 via-purple/10 to-gold/20 border border-gold/50 shadow-lg shadow-gold/20'
                } group-hover:scale-110 transition-transform duration-300`}>
                  <value.icon className={`w-6 h-6 ${value.color === 'primary' ? 'text-primary' : 'text-gold'}`} />
                </div>
              </div>
              <h3 className="font-heading text-xl font-bold mb-2">{value.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
