import { useState } from "react";
import { Upload, FileText, X, Loader2, CheckCircle, AlertTriangle, Info } from "lucide-react";
import { Button } from "@/components/ui/button";

const DemoUpload = () => {
  const [file, setFile] = useState<File | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState<null | {
    score: number;
    risks: string[];
    clauses: { original: string; simple: string }[];
  }>(null);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      setFile(droppedFile);
      simulateAnalysis();
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      simulateAnalysis();
    }
  };

  const simulateAnalysis = () => {
    setAnalyzing(true);
    setResults(null);
    
    setTimeout(() => {
      setAnalyzing(false);
      setResults({
        score: 72,
        risks: [
          "Auto-renewal clause found in Section 4.2",
          "High penalty fee (₹50,000) for early termination",
          "One-sided indemnification in Party A's favor",
          "Ambiguous dispute resolution terms"
        ],
        clauses: [
          {
            original: "Party A shall indemnify and hold harmless Party B against all claims...",
            simple: "If any problem occurs, you (Party A) will pay for all damages, even if it's not your fault."
          },
          {
            original: "This agreement shall auto-renew for successive 12-month periods...",
            simple: "This contract automatically renews every year unless you cancel 30 days before."
          }
        ]
      });
    }, 2500);
  };

  const resetDemo = () => {
    setFile(null);
    setResults(null);
    setAnalyzing(false);
  };

  return (
    <section className="py-24 relative" id="demo">
      <div className="container px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-6">
            <FileText className="w-4 h-4 text-primary" />
            <span className="text-sm text-muted-foreground">Try It Now</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
            See Legal Ease <span className="text-gradient">In Action</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Upload any document and watch our AI analyze it in real-time.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {!file ? (
            /* Upload Zone */
            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDrop}
              className="glass rounded-3xl p-12 text-center border-2 border-dashed border-border hover:border-primary/50 transition-all duration-300 cursor-pointer group"
            >
              <input
                type="file"
                onChange={handleFileSelect}
                className="hidden"
                id="file-upload"
                accept=".pdf,.doc,.docx,.txt"
              />
              <label htmlFor="file-upload" className="cursor-pointer block">
                <div className="w-20 h-20 rounded-2xl bg-primary/10 border border-primary/30 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Upload className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-2xl font-bold font-display mb-2 text-foreground">
                  Drop your document here
                </h3>
                <p className="text-muted-foreground mb-6">
                  or click to browse (PDF, DOC, DOCX, TXT)
                </p>
                <Button variant="hero">
                  Select File
                </Button>
              </label>
            </div>
          ) : (
            /* Results View */
            <div className="glass rounded-3xl p-8">
              {/* File info */}
              <div className="flex items-center justify-between mb-8 p-4 bg-secondary/50 rounded-xl">
                <div className="flex items-center gap-3">
                  <FileText className="w-8 h-8 text-primary" />
                  <div>
                    <p className="font-medium text-foreground">{file.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {(file.size / 1024).toFixed(1)} KB
                    </p>
                  </div>
                </div>
                <Button variant="ghost" size="icon" onClick={resetDemo}>
                  <X className="w-5 h-5" />
                </Button>
              </div>

              {analyzing ? (
                /* Loading state */
                <div className="text-center py-12">
                  <Loader2 className="w-12 h-12 text-primary mx-auto mb-4 animate-spin" />
                  <p className="text-lg font-medium text-foreground">Analyzing document...</p>
                  <p className="text-muted-foreground">Scanning clauses, detecting risks, verifying authenticity</p>
                </div>
              ) : results ? (
                /* Results */
                <div className="space-y-6">
                  {/* Rejection Score */}
                  <div className="p-6 rounded-2xl bg-gradient-to-r from-risk/10 to-auth/10 border border-risk/20">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-bold font-display flex items-center gap-2">
                        <AlertTriangle className="w-5 h-5 text-auth" />
                        Rejection Risk Score
                      </h3>
                      <span className="text-4xl font-bold text-auth font-display">{results.score}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-3">
                      <div 
                        className="h-3 rounded-full bg-gradient-to-r from-score via-auth to-risk transition-all duration-1000"
                        style={{ width: `${results.score}%` }}
                      />
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">
                      Moderate risk - 4 issues found that should be addressed before submission.
                    </p>
                  </div>

                  {/* Risks detected */}
                  <div className="p-6 rounded-2xl bg-risk/5 border border-risk/20">
                    <h3 className="text-xl font-bold font-display mb-4 flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5 text-risk" />
                      Risks Detected
                    </h3>
                    <ul className="space-y-3">
                      {results.risks.map((risk, i) => (
                        <li key={i} className="flex items-start gap-3 text-foreground">
                          <span className="w-6 h-6 rounded-full bg-risk/20 text-risk flex items-center justify-center text-xs font-bold shrink-0">
                            {i + 1}
                          </span>
                          {risk}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Clause translations */}
                  <div className="p-6 rounded-2xl bg-clause/5 border border-clause/20">
                    <h3 className="text-xl font-bold font-display mb-4 flex items-center gap-2">
                      <Info className="w-5 h-5 text-clause" />
                      Plain English Translations
                    </h3>
                    <div className="space-y-4">
                      {results.clauses.map((clause, i) => (
                        <div key={i} className="p-4 bg-secondary/30 rounded-xl">
                          <p className="text-sm text-muted-foreground italic mb-2">
                            "{clause.original}"
                          </p>
                          <div className="flex items-start gap-2">
                            <CheckCircle className="w-5 h-5 text-clause shrink-0" />
                            <p className="text-foreground font-medium">{clause.simple}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="flex gap-4 justify-center pt-4">
                    <Button variant="hero" size="lg">
                      Get Full Report
                    </Button>
                    <Button variant="outline" size="lg" onClick={resetDemo}>
                      Analyze Another
                    </Button>
                  </div>
                </div>
              ) : null}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default DemoUpload;
