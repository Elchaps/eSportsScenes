import { Card } from "@/components/ui/card";
import { Heart, Users, Award, Lightbulb, Zap } from "lucide-react";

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
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-card/30" data-testid="section-core-values">
      <div className="max-w-7xl mx-auto">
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
              className={`p-6 bg-card/50 backdrop-blur-sm border-2 ${
                value.color === 'primary' ? 'border-primary/30' : 'border-gold/30'
              } hover-elevate active-elevate-2 transition-all duration-300 group`}
            >
              <div className={`inline-flex items-center justify-center p-3 rounded-lg mb-4 ${
                value.color === 'primary' 
                  ? 'bg-primary/20 border border-primary/40' 
                  : 'bg-gold/20 border border-gold/40'
              } group-hover:scale-110 transition-transform duration-300`}>
                <value.icon className={`w-6 h-6 ${value.color === 'primary' ? 'text-primary' : 'text-gold'}`} />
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
