import { Card } from "@/components/ui/card";
import { Target, Eye } from "lucide-react";

export default function MissionVisionSection() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden" data-testid="section-mission-vision">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(255,200,0,0.08),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(187,107,217,0.08),transparent_50%)]"></div>
      <div className="absolute top-1/2 left-1/4 w-1/2 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-8">
          <Card 
            data-testid="card-mission"
            className="p-8 bg-card/20 backdrop-blur-md border-2 border-primary/40 hover-elevate active-elevate-2 transition-all duration-300 relative overflow-hidden group shadow-2xl shadow-primary/10"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-primary/15 via-purple/10 to-transparent rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700"></div>
            <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"></div>
            
            <div className="relative z-10">
              <div className="inline-flex items-center justify-center p-4 rounded-lg bg-primary/20 border border-primary/40 mb-6">
                <Target className="w-10 h-10 text-primary" />
              </div>
              <h3 className="font-heading text-2xl sm:text-3xl font-bold mb-4 uppercase tracking-tight">Mission</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Build Africa's largest, most credible, and inclusive online FIFA community.
              </p>
            </div>
          </Card>
          
          <Card 
            data-testid="card-vision"
            className="p-8 bg-card/20 backdrop-blur-md border-2 border-gold/40 hover-elevate active-elevate-2 transition-all duration-300 relative overflow-hidden group shadow-2xl shadow-gold/10"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-gold/15 via-purple/10 to-transparent rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700"></div>
            <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent"></div>
            
            <div className="relative z-10">
              <div className="inline-flex items-center justify-center p-4 rounded-lg bg-gold/20 border border-gold/40 mb-6">
                <Eye className="w-10 h-10 text-gold" />
              </div>
              <h3 className="font-heading text-2xl sm:text-3xl font-bold mb-4 uppercase tracking-tight">Vision</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Make Africa a global esports powerhouse.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
