import { Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";

const CTA = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary/10 rounded-full blur-3xl" />
      
      <div className="container px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-6">
            <Rocket className="w-4 h-4 text-primary" />
            <span className="text-sm text-muted-foreground">Start Today</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-6">
            Ready to Protect Your
            <span className="text-gradient block">Legal Interests?</span>
          </h2>
          
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Join thousands of users who trust Legal Ease to analyze their documents 
            and catch issues before they become problems.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" size="lg">
              Start Free Analysis
            </Button>
            <Button variant="glass" size="lg">
              Schedule Demo
            </Button>
          </div>
          
          <p className="text-sm text-muted-foreground mt-6">
            No credit card required • Free tier available • Instant results
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTA;
