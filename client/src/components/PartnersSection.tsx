import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Mail } from "lucide-react";

export default function PartnersSection() {
  const partners = [
    "MTN", "Red Bull", "PlayStation", 
    "YouTube Gaming", "Twitch", "Nando's",
    "Intel", "KFC", "Heineken"
  ];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden" data-testid="section-partners">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,200,255,0.08),transparent_70%)]"></div>
      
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
              className="p-8 bg-card/30 backdrop-blur-sm border border-primary/20 hover-elevate active-elevate-2 transition-all duration-300 group"
            >
              <div className="flex items-center justify-center h-20">
                <span className="font-heading text-xl sm:text-2xl font-bold text-muted-foreground group-hover:text-foreground group-hover:scale-110 transition-all duration-300">
                  {partner}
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
            className="bg-gradient-to-r from-gold to-primary hover:from-gold/90 hover:to-primary/90 text-primary-foreground font-heading font-bold text-lg px-8 py-6 h-auto shadow-lg shadow-gold/20"
          >
            <Mail className="w-5 h-5 mr-2" />
            Become a Partner
          </Button>
          <p className="text-sm text-muted-foreground mt-6 max-w-xl mx-auto">
            Let's make history together — one continent, one champion.
          </p>
        </div>
      </div>
    </section>
  );
}
