import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  MessageSquare, 
  Search, 
  FileText, 
  Clock, 
  Users, 
  Shield,
  Mic,
  Globe,
  Zap
} from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: MessageSquare,
      title: "Natural Conversation",
      description: "Ask questions in plain language, just like talking to a knowledgeable friend about your city.",
      color: "text-civic-blue"
    },
    {
      icon: Search,
      title: "Real-time Data",
      description: "Get live information from government APIs, including traffic, weather, and service status.",
      color: "text-civic-green"
    },
    {
      icon: FileText,
      title: "Step-by-Step Guides",
      description: "Receive clear instructions for licenses, permits, complaints, and other government processes.",
      color: "text-accent"
    },
    {
      icon: Clock,
      title: "24/7 Availability",
      description: "Access city services and information anytime, anywhere, without waiting for office hours.",
      color: "text-primary"
    },
    {
      icon: Mic,
      title: "Voice Interface",
      description: "Speak your questions naturally and get audio responses, perfect for accessibility.",
      color: "text-secondary"
    },
    {
      icon: Shield,
      title: "Secure & Private",
      description: "Your data is protected with enterprise-grade security while accessing public information.",
      color: "text-civic-blue"
    }
  ];

  const stats = [
    {
      icon: Users,
      value: "10,000+",
      label: "Citizens Served",
      description: "Helping residents daily"
    },
    {
      icon: Globe,
      value: "50+",
      label: "Data Sources",
      description: "Connected APIs & websites"
    },
    {
      icon: Zap,
      value: "< 5s",
      label: "Response Time",
      description: "Lightning-fast answers"
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold">
            Your Digital City Assistant
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            CityMate bridges the gap between citizens and government services with 
            AI-powered assistance that understands your needs.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-medium transition-all duration-300 border-0 shadow-soft animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-muted group-hover:bg-gradient-hero group-hover:text-white transition-all duration-300">
                    <feature.icon className={`w-5 h-5 ${feature.color} group-hover:text-white transition-colors`} />
                  </div>
                  <CardTitle className="text-lg group-hover:text-primary transition-colors">
                    {feature.title}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats Section */}
        <div className="bg-gradient-subtle rounded-2xl p-8 lg:p-12">
          <div className="text-center mb-8">
            <h3 className="text-2xl lg:text-3xl font-bold mb-4">
              Trusted by Citizens Everywhere
            </h3>
            <p className="text-muted-foreground">
              Making government services accessible to everyone, one conversation at a time.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className="text-center group animate-fade-in"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-hero text-white mb-4 group-hover:scale-110 transition-transform duration-300">
                  <stat.icon className="w-6 h-6" />
                </div>
                <div className="text-3xl lg:text-4xl font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="font-semibold text-foreground mb-1">
                  {stat.label}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat.description}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;