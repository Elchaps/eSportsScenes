import { Trophy, Globe, Gamepad2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { TriangleSymbol, CircleSymbol, SquareSymbol } from "./PlayStationSymbols";

export default function AboutSection() {
  const features = [
    {
      icon: Trophy,
      title: "Elite Competition",
      description: "Battle for continental glory"
    },
    {
      icon: Globe,
      title: "Pan-African",
      description: "Players from every corner"
    },
    {
      icon: Gamepad2,
      title: "Online Tournament",
      description: "Compete from your setup"
    }
  ];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden" data-testid="section-about">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(0,200,255,0.08),transparent_50%)]"></div>
      <div className="absolute top-1/2 left-0 w-1/2 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent"></div>
      <div className="absolute top-1/4 right-0 w-1/3 h-px bg-gradient-to-r from-transparent via-purple/20 to-transparent"></div>
      
      <div className="absolute top-10 right-10 opacity-10">
        <TriangleSymbol className="text-primary" size={80} />
      </div>
      <div className="absolute bottom-20 left-10 opacity-10">
        <SquareSymbol className="text-gold" size={70} />
      </div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-12 h-1 bg-gradient-to-r from-primary to-gold rounded-full"></div>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold uppercase tracking-tight">
              About the Tournament
            </h2>
            <div className="w-12 h-1 bg-gradient-to-r from-gold to-primary rounded-full"></div>
          </div>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <p className="text-lg text-foreground leading-relaxed">
              The Continental Cup unites gamers from every corner of Africa in one electrifying digital arena. This isn't just a tournament — it's a movement celebrating Africa's passion, skill, and gaming potential.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Players compete online from their own setups, streaming live matches across Twitch, YouTube, and Facebook Gaming. From casuals to elites — everyone can represent their country and battle for continental glory.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
            {features.map((feature, index) => (
              <Card 
                key={index}
                data-testid={`card-feature-${index}`}
                className="p-6 bg-card/30 backdrop-blur-sm border-primary/30 hover-elevate active-elevate-2 transition-all duration-300 relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-purple/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="flex flex-col items-center text-center gap-3 relative z-10">
                  <div className="p-4 rounded-lg bg-gradient-to-br from-primary/20 via-purple/20 to-gold/20 border border-primary/40 shadow-lg shadow-primary/20">
                    <feature.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-heading font-bold text-xl">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
