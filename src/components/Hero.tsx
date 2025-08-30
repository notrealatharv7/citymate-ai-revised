import { Button } from "@/components/ui/button";
import { MessageSquare, Mic, Search } from "lucide-react";
import heroImage from "@/assets/hero-citymate.jpg";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-subtle">
      <div className="container mx-auto px-4 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                Chat with Your City Like a{" "}
                <span className="bg-gradient-hero bg-clip-text text-transparent">
                  Friend
                </span>
              </h1>
              <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed">
                CityMate is your AI-powered assistant that makes government services 
                as easy as asking a question. Get instant answers, step-by-step guidance, 
                and real-time city information.
              </p>
            </div>

            {/* Sample Questions */}
            <div className="space-y-3">
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                Try asking:
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  "Where do I report a pothole?",
                  "What's the air quality today?",
                  "When will water supply resume?",
                ].map((question, index) => (
                  <div
                    key={index}
                    className="px-3 py-2 bg-card rounded-lg text-sm text-muted-foreground border shadow-soft hover:shadow-medium transition-all duration-300 cursor-pointer hover:text-foreground"
                  >
                    "{question}"
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="hero" size="lg" className="group">
                <MessageSquare className="group-hover:scale-110 transition-transform" />
                Start Chatting
              </Button>
              <Button variant="outline" size="lg" className="group">
                <Mic className="group-hover:scale-110 transition-transform" />
                Try Voice Mode
              </Button>
            </div>

            {/* Quick Stats */}
            <div className="flex gap-8 pt-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">24/7</div>
                <div className="text-sm text-muted-foreground">Available</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-secondary">100+</div>
                <div className="text-sm text-muted-foreground">Services</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-accent">5 sec</div>
                <div className="text-sm text-muted-foreground">Avg Response</div>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative animate-slide-up">
            <div className="relative rounded-2xl overflow-hidden shadow-medium">
              <img
                src={heroImage}
                alt="Smart city with digital connectivity representing CityMate AI assistant"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-civic-blue/20 to-transparent"></div>
            </div>
            
            {/* Floating Chat Preview */}
            <div className="absolute -bottom-6 -left-6 bg-card p-4 rounded-xl shadow-medium border animate-pulse-soft">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-hero rounded-full flex items-center justify-center">
                  <Search className="w-4 h-4 text-white" />
                </div>
                <div className="space-y-1">
                  <div className="text-sm font-medium">CityMate AI</div>
                  <div className="text-xs text-muted-foreground">
                    Ready to help with city services...
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;