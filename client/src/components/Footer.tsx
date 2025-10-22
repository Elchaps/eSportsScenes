import { SiInstagram, SiTiktok, SiTwitch, SiYoutube, SiX } from "react-icons/si";
import { Mail, Gamepad2 } from "lucide-react";
import { TriangleSymbol, CircleSymbol, CrossSymbol, SquareSymbol } from "./PlayStationSymbols";

export default function Footer() {
  const socialLinks = [
    { icon: SiInstagram, label: "Instagram", url: "https://instagram.com/esportscenes" },
    { icon: SiTiktok, label: "TikTok", url: "https://tiktok.com/@esportscenes" },
    { icon: SiTwitch, label: "Twitch", url: "https://twitch.tv/esportscenes" },
    { icon: SiYoutube, label: "YouTube", url: "https://youtube.com/@esportscenes" },
    { icon: SiX, label: "Twitter", url: "https://twitter.com/esportscenes" },
  ];

  return (
    <footer className="bg-card/10 border-t border-border/30 py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden" data-testid="footer">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(0,200,255,0.08),transparent_50%)]"></div>
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="font-heading text-2xl font-bold mb-4 bg-gradient-to-r from-primary to-gold bg-clip-text text-transparent">
              The Continental Cup
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              Africa's biggest online FIFA showdown
            </p>
            <p className="text-xs text-muted-foreground">
              Powered by eSportsScenes
            </p>
          </div>
          
          <div>
            <h4 className="font-heading text-sm font-bold mb-4 uppercase tracking-wider text-foreground">
              Connect With Us
            </h4>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid={`link-social-${social.label.toLowerCase()}`}
                  className="p-2 rounded-lg bg-background/20 border border-primary/30 hover-elevate active-elevate-2 transition-all duration-300 backdrop-blur-sm"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5 text-muted-foreground hover:text-primary transition-colors" />
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-heading text-sm font-bold mb-4 uppercase tracking-wider text-foreground">
              Get In Touch
            </h4>
            <a 
              href="mailto:info@esportscenes.com"
              data-testid="link-email"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              <Mail className="w-4 h-4" />
              info@esportscenes.com
            </a>
          </div>
        </div>
        
        <div className="pt-8 border-t border-border/50">
          <div className="flex items-center justify-center gap-4 mb-4">
            <TriangleSymbol className="text-primary/40" size={20} />
            <CircleSymbol className="text-gold/40" size={20} />
            <p className="text-center font-heading text-lg font-bold text-gold">
              One Continent. One Champion.
            </p>
            <CrossSymbol className="text-purple/40" size={20} />
            <SquareSymbol className="text-primary/40" size={20} />
          </div>
          <div className="flex items-center justify-center gap-2 mb-2">
            <Gamepad2 className="w-4 h-4 text-primary/60" />
            <p className="text-center text-xs text-muted-foreground">
              Potential Partners: Red Bull | MTN | PlayStation | Twitch | YouTube Gaming
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
