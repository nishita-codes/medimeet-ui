import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Calendar, Heart, Shield, Users } from "lucide-react";

const Landing = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden gradient-hero py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col items-center text-center space-y-8">
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-1000">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-primary-foreground">
                Your Health,
                <br />
                <span className="text-accent">Simplified</span>
              </h1>
              <p className="text-xl md:text-2xl text-primary-foreground/90 max-w-2xl mx-auto">
                Book appointments with trusted healthcare professionals in seconds
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200">
              <Button
                asChild
                size="lg"
                className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8 py-6 shadow-large"
              >
                <Link to="/login">Get Started</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="bg-primary-foreground/10 backdrop-blur-sm border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/20 text-lg px-8 py-6"
              >
                <Link to="/register">Sign Up</Link>
              </Button>
            </div>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary-foreground/10 rounded-full blur-3xl"></div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-background">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            Why Choose <span className="text-primary">MediMeet</span>?
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Calendar,
                title: "Easy Booking",
                description: "Schedule appointments in just a few clicks",
              },
              {
                icon: Users,
                title: "Trusted Doctors",
                description: "Connect with verified healthcare professionals",
              },
              {
                icon: Shield,
                title: "Secure & Private",
                description: "Your health data is protected with encryption",
              },
              {
                icon: Heart,
                title: "Care You Deserve",
                description: "Quality healthcare accessible to everyone",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="gradient-card p-6 rounded-2xl shadow-soft hover:shadow-medium transition-smooth group"
              >
                <div className="bg-medical-blue-light p-4 rounded-xl w-fit mb-4 group-hover:scale-110 transition-smooth">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-medical-blue-light">
        <div className="container mx-auto max-w-4xl text-center space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-muted-foreground">
            Join thousands of patients who trust MediMeet for their healthcare needs
          </p>
          <Button
            asChild
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-6 shadow-medium"
          >
            <Link to="/register">Create Your Account</Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Landing;
