import { Upload, Cpu, FileCheck, Download, Sparkles } from "lucide-react";

const steps = [
  {
    icon: Upload,
    title: "Upload Document",
    description: "Drop your legal document, contract, or government form in any format."
  },
  {
    icon: Cpu,
    title: "AI Analysis",
    description: "Our advanced AI scans every clause, signature, and detail in seconds."
  },
  {
    icon: FileCheck,
    title: "Get Insights",
    description: "Receive risk scores, plain-English explanations, and actionable fixes."
  },
  {
    icon: Download,
    title: "Submit Confidently",
    description: "Download the optimized version or fix issues before submission."
  }
];

const HowItWorks = () => {
  return (
    <section className="py-24 relative overflow-hidden" id="how-it-works">
      {/* Background accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary/5 rounded-full blur-3xl" />
      
      <div className="container px-4 relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-6">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm text-muted-foreground">Simple Process</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
            How It <span className="text-gradient">Works</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get your documents analyzed in under a minute with our streamlined process.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connection line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary/30 to-transparent -translate-y-1/2" />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative group">
                {/* Step number */}
                <div className="absolute -top-4 -left-4 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold font-display z-10">
                  {index + 1}
                </div>
                
                {/* Card */}
                <div className="glass rounded-2xl p-6 text-center transition-all duration-300 hover:scale-105 group-hover:shadow-glow h-full">
                  {/* Icon */}
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/30 flex items-center justify-center mx-auto mb-5 transition-transform duration-300 group-hover:scale-110">
                    <step.icon className="w-8 h-8 text-primary" />
                  </div>
                  
                  <h3 className="text-xl font-bold font-display mb-3 text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
