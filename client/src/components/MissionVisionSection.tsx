import { Card } from "@/components/ui/card";
import { Target, Eye } from "lucide-react";

export default function MissionVisionSection() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden" data-testid="section-mission-vision">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(255,200,0,0.05),transparent_50%)]"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-8">
          <Card 
            data-testid="card-mission"
            className="p-8 bg-gradient-to-br from-card/80 to-card/50 backdrop-blur-sm border-2 border-primary/30 hover-elevate active-elevate-2 transition-all duration-300 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-primary/10 to-transparent rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700"></div>
            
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
            className="p-8 bg-gradient-to-br from-card/80 to-card/50 backdrop-blur-sm border-2 border-gold/30 hover-elevate active-elevate-2 transition-all duration-300 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-gold/10 to-transparent rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700"></div>
            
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
