import { 
  Shield, 
  FileText, 
  ScanSearch, 
  ClipboardCheck, 
  TrendingUp,
  AlertCircle,
  ArrowRight
} from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "AI Risk & Scam Detection",
    description: "Automatically highlights hidden penalties, unfair terms, fraud indicators, and ambiguous language that even lawyers might miss.",
    color: "risk",
    examples: [
      "Hidden auto-renewal clauses",
      "One-sided liability terms",
      "Excessive penalty fees",
      "Vague obligations"
    ]
  },
  {
    icon: FileText,
    title: "Clause-to-Example Converter",
    description: "Transform complex legal jargon into simple, understandable examples that anyone can comprehend.",
    color: "clause",
    examples: [
      '"Party A indemnifies Party B…"',
      '➡ "If damage occurs, A pays for it"'
    ]
  },
  {
    icon: ScanSearch,
    title: "Document Authenticity Checker",
    description: "Detect fake, tampered, or invalid documents before submission. Identifies blurred images, missing signatures, and mismatched data.",
    color: "auth",
    examples: [
      "Tampered signatures",
      "Blurred/cutoff images",
      "Mismatched names/dates",
      "Missing stamps"
    ]
  },
  {
    icon: ClipboardCheck,
    title: "Department-wise Auto Checklist",
    description: "Get customized checklists based on the specific department or court your document is for.",
    color: "checklist",
    examples: [
      "Passport Office → Address proof rules",
      "Court → Stamp paper + Notarization",
      "Income Tax → PAN/ITR requirements"
    ]
  },
  {
    icon: TrendingUp,
    title: "Rejection Prediction Score",
    description: "Know your document's rejection probability before submission. Get actionable insights to fix issues.",
    color: "score",
    examples: [
      '"80% rejection risk — 2 signatures missing"',
      "Fix suggestions provided instantly"
    ]
  }
];

const colorClasses: Record<string, { bg: string; border: string; text: string; glow: string }> = {
  risk: { 
    bg: "bg-risk/10", 
    border: "border-risk/30", 
    text: "text-risk",
    glow: "group-hover:shadow-[0_0_40px_hsl(0_72%_55%_/_0.2)]"
  },
  clause: { 
    bg: "bg-clause/10", 
    border: "border-clause/30", 
    text: "text-clause",
    glow: "group-hover:shadow-[0_0_40px_hsl(174_72%_50%_/_0.2)]"
  },
  auth: { 
    bg: "bg-auth/10", 
    border: "border-auth/30", 
    text: "text-auth",
    glow: "group-hover:shadow-[0_0_40px_hsl(45_93%_58%_/_0.2)]"
  },
  checklist: { 
    bg: "bg-checklist/10", 
    border: "border-checklist/30", 
    text: "text-checklist",
    glow: "group-hover:shadow-[0_0_40px_hsl(262_83%_58%_/_0.2)]"
  },
  score: { 
    bg: "bg-score/10", 
    border: "border-score/30", 
    text: "text-score",
    glow: "group-hover:shadow-[0_0_40px_hsl(142_71%_45%_/_0.2)]"
  }
};

const Features = () => {
  return (
    <section className="py-24 relative" id="features">
      <div className="container px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-6">
            <AlertCircle className="w-4 h-4 text-primary" />
            <span className="text-sm text-muted-foreground">Powerful Features</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
            Everything You Need for
            <span className="text-gradient block">Legal Document Safety</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our AI analyzes documents with capabilities that even seasoned lawyers find impressive.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const colors = colorClasses[feature.color];
            return (
              <div 
                key={index}
                className={`group glass rounded-2xl p-6 transition-all duration-500 hover:scale-[1.02] ${colors.glow}`}
              >
                {/* Icon */}
                <div className={`w-14 h-14 rounded-xl ${colors.bg} ${colors.border} border flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110`}>
                  <feature.icon className={`w-7 h-7 ${colors.text}`} />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold font-display mb-3 text-foreground">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {feature.description}
                </p>

                {/* Examples */}
                <div className={`space-y-2 p-4 rounded-xl ${colors.bg} border ${colors.border}`}>
                  {feature.examples.map((example, i) => (
                    <div key={i} className="text-sm text-foreground/80 flex items-start gap-2">
                      <ArrowRight className={`w-4 h-4 ${colors.text} shrink-0 mt-0.5`} />
                      <span>{example}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
