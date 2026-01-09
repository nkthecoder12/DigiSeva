import { ArrowRight, Shield, Users, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const navigate = useNavigate();
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-subtle" />
      
      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-gov-orange/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-gov-blue/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border mb-8 animate-fade-in">
            <Shield className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-muted-foreground">
              Official Government Services Portal
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-display-sm md:text-display mb-6 animate-slide-up">
            <span className="text-gradient-hero">
              Simplifying Digital
            </span>
            <br />
            <span className="text-foreground">
              Government Services for Everyone
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed animate-slide-up" style={{ animationDelay: "0.1s" }}>
            A guided assistant that helps first-time users easily navigate Digital India services without confusion. Get started in minutes, not hours.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <Button
              size="lg"
              className="rounded-full px-8 py-6 text-lg shadow-button group"
              onClick={() => navigate("/service/income-certificate")}
            >
              Get Started
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline" size="lg" className="rounded-full px-8 py-6 text-lg">
              Watch Demo
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto animate-slide-up" style={{ animationDelay: "0.3s" }}>
            <div className="flex flex-col items-center p-6 rounded-2xl bg-card shadow-card border border-border">
              <Users className="w-8 h-8 text-primary mb-3" />
              <div className="text-3xl font-bold text-foreground mb-1">50L+</div>
              <div className="text-sm text-muted-foreground">Citizens Served</div>
            </div>
            <div className="flex flex-col items-center p-6 rounded-2xl bg-card shadow-card border border-border">
              <Zap className="w-8 h-8 text-primary mb-3" />
              <div className="text-3xl font-bold text-foreground mb-1">100+</div>
              <div className="text-sm text-muted-foreground">Services Available</div>
            </div>
            <div className="flex flex-col items-center p-6 rounded-2xl bg-card shadow-card border border-border">
              <Shield className="w-8 h-8 text-primary mb-3" />
              <div className="text-3xl font-bold text-foreground mb-1">99.9%</div>
              <div className="text-sm text-muted-foreground">Uptime Guaranteed</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
