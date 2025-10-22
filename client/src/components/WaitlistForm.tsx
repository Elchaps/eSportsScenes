import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertWaitlistEntrySchema, type InsertWaitlistEntry } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Rocket, Gamepad2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { TriangleSymbol, CircleSymbol, CrossSymbol, SquareSymbol } from "./PlayStationSymbols";

export default function WaitlistForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();
  
  const form = useForm<InsertWaitlistEntry>({
    resolver: zodResolver(insertWaitlistEntrySchema),
    defaultValues: {
      playstationUsername: "",
      fullName: "",
      email: "",
      phoneNumber: "",
    },
  });

  const onSubmit = async (data: InsertWaitlistEntry) => {
    console.log('Waitlist submission:', data);
    setIsSubmitted(true);
    
    toast({
      title: "You're on the list!",
      description: "We'll notify you when registrations open.",
    });
    
    form.reset();
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <section 
      id="waitlist"
      className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-gradient-to-br from-primary/5 via-purple/5 to-gold/5" 
      data-testid="section-waitlist"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,200,0,0.12),transparent_60%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(0,200,255,0.12),transparent_60%)]"></div>
      <div className="absolute top-1/4 left-1/4 w-1/2 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>
      <div className="absolute top-3/4 right-1/4 w-1/2 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent"></div>
      
      <div className="absolute top-10 left-10 opacity-10 animate-pulse">
        <TriangleSymbol className="text-primary" size={70} />
      </div>
      <div className="absolute top-20 right-10 opacity-10 animate-pulse" style={{ animationDelay: '0.7s' }}>
        <CircleSymbol className="text-gold" size={65} />
      </div>
      <div className="absolute bottom-20 left-20 opacity-10 animate-pulse" style={{ animationDelay: '1.2s' }}>
        <CrossSymbol className="text-purple" size={60} />
      </div>
      <div className="absolute bottom-10 right-20 opacity-10 animate-pulse" style={{ animationDelay: '1.8s' }}>
        <SquareSymbol className="text-primary" size={75} />
      </div>
      
      <div className="max-w-2xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-4">
            <Rocket className="w-6 h-6 text-gold animate-pulse" />
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold uppercase tracking-tight">
              Join the Waiting List
            </h2>
            <Rocket className="w-6 h-6 text-primary animate-pulse" />
          </div>
          <p className="text-lg text-muted-foreground">
            Be among the first to compete for Africa's ultimate FIFA crown. Limited early access slots available.
          </p>
        </div>
        
        <div className="bg-card/20 backdrop-blur-md border-2 border-primary/40 rounded-lg p-8 shadow-2xl shadow-primary/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-purple/10 to-transparent rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="playstationUsername"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-heading text-sm uppercase tracking-wide flex items-center gap-2">
                      <Gamepad2 className="w-4 h-4 text-primary" />
                      PlayStation Username
                    </FormLabel>
                    <FormControl>
                      <Input 
                        {...field} 
                        placeholder="YourPSN_ID"
                        data-testid="input-playstation-username"
                        className="bg-background/30 border-primary/40 focus:border-primary focus:shadow-lg focus:shadow-primary/20 backdrop-blur-sm"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="fullName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-heading text-sm uppercase tracking-wide">Full Name</FormLabel>
                    <FormControl>
                      <Input 
                        {...field} 
                        placeholder="John Doe"
                        data-testid="input-full-name"
                        className="bg-background/30 border-primary/40 focus:border-primary focus:shadow-lg focus:shadow-primary/20 backdrop-blur-sm"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-heading text-sm uppercase tracking-wide">Email Address</FormLabel>
                    <FormControl>
                      <Input 
                        {...field} 
                        type="email"
                        placeholder="you@example.com"
                        data-testid="input-email"
                        className="bg-background/30 border-primary/40 focus:border-primary focus:shadow-lg focus:shadow-primary/20 backdrop-blur-sm"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="phoneNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-heading text-sm uppercase tracking-wide">Phone Number</FormLabel>
                    <FormControl>
                      <Input 
                        {...field} 
                        type="tel"
                        placeholder="+234 800 000 0000"
                        data-testid="input-phone-number"
                        className="bg-background/30 border-primary/40 focus:border-primary focus:shadow-lg focus:shadow-primary/20 backdrop-blur-sm"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <Button
                type="submit"
                size="lg"
                disabled={form.formState.isSubmitting || isSubmitted}
                data-testid="button-submit-waitlist"
                className="relative w-full bg-gradient-to-r from-primary via-purple to-gold hover:from-primary/90 hover:via-purple/90 hover:to-gold/90 text-primary-foreground font-heading font-bold text-lg py-6 h-auto shadow-2xl shadow-primary/30 border border-primary/50"
              >
                <span className="relative z-10">{isSubmitted ? "You're on the list!" : "Join the Waitlist"}</span>
                <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-white/20 to-primary/0 blur-xl opacity-50"></div>
              </Button>
              
              <p className="text-xs text-center text-muted-foreground">
                Get notified first when registrations open.
              </p>
            </form>
          </Form>
        </div>
      </div>
    </section>
  );
}
