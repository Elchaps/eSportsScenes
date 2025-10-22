import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Mail, Gamepad2 } from "lucide-react";
import { SquareSymbol, TriangleSymbol } from "./PlayStationSymbols";

export default function PartnersSection() {
  const partners = [
    { name: "MTN", hasIcon: false },
    { name: "Red Bull", hasIcon: false },
    { name: "PlayStation", hasIcon: true },
    { name: "YouTube Gaming", hasIcon: false },
    { name: "Twitch", hasIcon: false },
    { name: "Nando's", hasIcon: false },
    { name: "Intel", hasIcon: false },
    { name: "KFC", hasIcon: false },
    { name: "Heineken", hasIcon: false }
  ];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden" data-testid="section-partners">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,200,255,0.1),transparent_70%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,200,0,0.08),transparent_60%)]"></div>
      <div className="absolute top-1/3 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent"></div>
      <div className="absolute top-2/3 right-0 w-2/3 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent"></div>
      
      <div className="absolute top-10 left-10 opacity-10">
        <SquareSymbol className="text-primary" size={100} />
      </div>
      <div className="absolute bottom-10 right-10 opacity-10">
        <TriangleSymbol className="text-gold" size={95} />
      </div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold mb-4 uppercase tracking-tight">
            Partner With Us
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We're inviting bold brands to power the future of African esports.
          </p>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-4 mb-12">
          {partners.map((partner, index) => (
            <Card 
              key={index}
              data-testid={`card-partner-${index}`}
              className="p-8 bg-card/15 backdrop-blur-md border border-primary/30 hover-elevate active-elevate-2 transition-all duration-300 group relative overflow-hidden shadow-lg shadow-primary/5"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-purple/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="flex items-center justify-center gap-3 h-20 relative z-10">
                {partner.hasIcon && <Gamepad2 className="w-6 h-6 text-primary opacity-70 group-hover:opacity-100 transition-opacity" />}
                <span className="font-heading text-xl sm:text-2xl font-bold text-muted-foreground/70 group-hover:text-foreground group-hover:scale-110 transition-all duration-300">
                  {partner.name}
                </span>
              </div>
            </Card>
          ))}
        </div>
        
        <div className="text-center">
          <Button
            size="lg"
            data-testid="button-become-partner"
            onClick={() => window.location.href = 'mailto:partnerships@esportscenes.com'}
            className="relative bg-gradient-to-r from-gold via-purple to-primary hover:from-gold/90 hover:via-purple/90 hover:to-primary/90 text-primary-foreground font-heading font-bold text-lg px-8 py-6 h-auto shadow-2xl shadow-gold/30 border border-gold/50"
          >
            <span className="relative z-10 flex items-center gap-2">
              <Mail className="w-5 h-5" />
              Become a Partner
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-gold/0 via-white/20 to-gold/0 blur-xl opacity-50"></div>
          </Button>
          <p className="text-sm text-muted-foreground mt-6 max-w-xl mx-auto">
            Let's make history together — one continent, one champion.
          </p>
        </div>
      </div>
    </section>
  );
}
