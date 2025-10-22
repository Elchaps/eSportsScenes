import { Button } from "@/components/ui/button";
import { Trophy, Gamepad2 } from "lucide-react";
import africaMapImage from "@assets/generated_images/Africa_map_neon_network_b623f2ff.png";
import { TriangleSymbol, CircleSymbol, CrossSymbol, SquareSymbol } from "./PlayStationSymbols";

interface HeroSectionProps {
  onJoinWaitlist: () => void;
}

export default function HeroSection({ onJoinWaitlist }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${africaMapImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/90 to-background"></div>
      </div>
      
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(0,200,255,0.15),transparent_40%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_60%,rgba(187,107,217,0.1),transparent_40%)]"></div>
      <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-primary/30 to-transparent"></div>
      <div className="absolute top-0 right-1/3 w-px h-full bg-gradient-to-b from-transparent via-purple/20 to-transparent"></div>
      
      <div className="absolute top-20 left-10 opacity-20 animate-pulse">
        <TriangleSymbol className="text-primary" size={60} />
      </div>
      <div className="absolute top-40 right-20 opacity-20 animate-pulse" style={{ animationDelay: '0.5s' }}>
        <CircleSymbol className="text-gold" size={50} />
      </div>
      <div className="absolute bottom-40 left-20 opacity-20 animate-pulse" style={{ animationDelay: '1s' }}>
        <CrossSymbol className="text-purple" size={55} />
      </div>
      <div className="absolute bottom-20 right-40 opacity-20 animate-pulse" style={{ animationDelay: '1.5s' }}>
        <SquareSymbol className="text-primary" size={45} />
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/40 bg-gradient-to-r from-primary/5 via-purple/5 to-gold/5 mb-8 backdrop-blur-sm shadow-lg shadow-primary/10">
          <Trophy className="w-4 h-4 text-gold animate-pulse" />
          <span className="text-sm font-medium text-foreground/80 uppercase tracking-wider">Africa's Premier Esports Event</span>
        </div>
        
        <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
          <span className="bg-gradient-to-r from-primary via-gold to-primary bg-clip-text text-transparent animate-pulse">
            The Continental Cup
          </span>
          <br />
          <span className="text-foreground">Africa's Biggest Online</span>
          <br />
          <span className="text-foreground">FIFA Showdown</span>
        </h1>
        
        <p className="text-2xl sm:text-3xl font-heading font-bold text-gold mb-4 tracking-wide">
          One Continent. One Champion.
        </p>
        
        <p className="text-lg sm:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
          Powered by eSportsScenes — Africa's Home of Esports.
        </p>
        
        <Button 
          size="lg" 
          onClick={onJoinWaitlist}
          data-testid="button-join-waitlist-hero"
          className="relative bg-gradient-to-r from-primary via-purple to-gold hover:from-primary/90 hover:via-purple/90 hover:to-gold/90 text-primary-foreground font-heading font-bold text-lg px-8 py-6 h-auto shadow-2xl shadow-primary/30 border border-primary/50"
        >
          <span className="relative z-10">Join the Waiting List</span>
          <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-white/20 to-primary/0 blur-xl opacity-50"></div>
        </Button>
        
        <div className="mt-16 pt-16 border-t border-border/50">
          <p className="text-sm text-muted-foreground mb-6 max-w-3xl mx-auto">
            We're building Africa's biggest online FIFA showdown — and we're calling on brands like MTN, Red Bull, and PlayStation to help us make history.
          </p>
          
          <div className="flex flex-wrap items-center justify-center gap-8 opacity-40">
            <div className="text-2xl font-bold text-foreground/80">MTN</div>
            <div className="text-2xl font-bold text-foreground/80">Red Bull</div>
            <div className="flex items-center gap-2">
              <Gamepad2 className="w-6 h-6 text-primary" />
              <div className="text-2xl font-bold text-foreground/80">PlayStation</div>
            </div>
            <div className="text-2xl font-bold text-foreground/80">Twitch</div>
            <div className="text-2xl font-bold text-foreground/80">YouTube Gaming</div>
          </div>
        </div>
      </div>
    </section>
  );
}
