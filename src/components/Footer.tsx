import { Scale, Mail, Twitter, Linkedin, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-card/30">
      <div className="container px-4 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center">
                <Scale className="w-5 h-5 text-primary" />
              </div>
              <span className="text-2xl font-bold font-display">Legal Ease</span>
            </div>
            <p className="text-muted-foreground max-w-md mb-6">
              AI-powered legal document analysis that protects you from risks, 
              decodes complex clauses, and ensures your submissions are rejection-proof.
            </p>
            <div className="flex gap-3">
              {[Twitter, Linkedin, Github, Mail].map((Icon, i) => (
                <Button key={i} variant="ghost" size="icon" className="hover:text-primary">
                  <Icon className="w-5 h-5" />
                </Button>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold font-display mb-4 text-foreground">Product</h4>
            <ul className="space-y-3">
              {["Features", "How It Works", "Pricing", "Demo"].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase().replace(" ", "-")}`} className="text-muted-foreground hover:text-primary transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold font-display mb-4 text-foreground">Support</h4>
            <ul className="space-y-3">
              {["Documentation", "FAQ", "Contact Us", "Privacy Policy"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © 2024 Legal Ease. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            Made with ❤️ for secure legal transactions
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
