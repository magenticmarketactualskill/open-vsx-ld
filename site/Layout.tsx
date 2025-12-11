import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Github, ExternalLink } from "lucide-react";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  const navItems = [
    { name: "Features", path: "/features" },
    { name: "How It Works", path: "/how-it-works" },
    { name: "Documentation", path: "/docs" },
    { name: "Examples", path: "/examples" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground overflow-x-hidden">
      {/* Background Grid Effect */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-20" 
           style={{ 
             backgroundImage: 'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)', 
             backgroundSize: '40px 40px' 
           }}>
      </div>
      
      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/">
            <a className="flex items-center gap-2 font-mono font-bold text-xl tracking-tighter hover:opacity-80 transition-opacity">
              <div className="w-8 h-8 bg-primary/20 rounded-sm flex items-center justify-center border border-primary/50">
                <span className="text-primary text-lg">LD</span>
              </div>
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">
                Open-VSX-LD
              </span>
            </a>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <Link key={item.path} href={item.path}>
                <a className={cn(
                  "text-sm font-medium transition-colors hover:text-primary",
                  location === item.path ? "text-primary" : "text-muted-foreground"
                )}>
                  {item.name}
                </a>
              </Link>
            ))}
            <div className="h-4 w-px bg-border mx-2" />
            <a href="https://github.com/eclipse/openvsx" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
              <Github className="w-5 h-5" />
            </a>
            <Button variant="outline" size="sm" className="font-mono text-xs border-primary/50 text-primary hover:bg-primary/10 hover:text-primary">
              Get Started
            </Button>
          </nav>

          {/* Mobile Nav */}
          <Sheet>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="w-5 h-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] border-l border-border bg-background/95 backdrop-blur-xl">
              <div className="flex flex-col gap-8 mt-8">
                <div className="flex flex-col gap-4">
                  {navItems.map((item) => (
                    <Link key={item.path} href={item.path}>
                      <a className={cn(
                        "text-lg font-medium transition-colors hover:text-primary",
                        location === item.path ? "text-primary" : "text-muted-foreground"
                      )}>
                        {item.name}
                      </a>
                    </Link>
                  ))}
                </div>
                <div className="h-px w-full bg-border" />
                <div className="flex flex-col gap-4">
                  <a href="https://github.com/eclipse/openvsx" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                    <Github className="w-5 h-5" />
                    <span>GitHub</span>
                  </a>
                  <Button className="w-full font-mono">Get Started</Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 z-10 relative">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-border/40 bg-background/50 backdrop-blur-sm z-10 relative">
        <div className="container py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2 font-mono font-bold text-lg">
                <div className="w-6 h-6 bg-primary/20 rounded-sm flex items-center justify-center border border-primary/50">
                  <span className="text-primary text-xs">LD</span>
                </div>
                <span>Open-VSX-LD</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                A semantic refinement of the Open VSX Registry enabling intelligent plugin collaboration through linked data.
              </p>
            </div>
            
            <div>
              <h4 className="font-mono font-bold mb-4 text-sm">Project</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/about"><a className="hover:text-primary transition-colors">About</a></Link></li>
                <li><Link href="/features"><a className="hover:text-primary transition-colors">Features</a></Link></li>
                <li><Link href="/roadmap"><a className="hover:text-primary transition-colors">Roadmap</a></Link></li>
                <li><Link href="/team"><a className="hover:text-primary transition-colors">Team</a></Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-mono font-bold mb-4 text-sm">Resources</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/docs"><a className="hover:text-primary transition-colors">Documentation</a></Link></li>
                <li><Link href="/api"><a className="hover:text-primary transition-colors">API Reference</a></Link></li>
                <li><a href="https://json-ld.org" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors flex items-center gap-1">JSON-LD <ExternalLink className="w-3 h-3" /></a></li>
                <li><a href="https://open-vsx.org" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors flex items-center gap-1">Open VSX <ExternalLink className="w-3 h-3" /></a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-mono font-bold mb-4 text-sm">Community</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">GitHub Discussions</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Discord</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Twitter</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Blog</a></li>
              </ul>
            </div>
          </div>
          
          <div className="mt-12 pt-8 border-t border-border/40 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
            <p>© 2025 Open-VSX-LD Project. Open source under MIT License.</p>
            <div className="flex gap-6">
              <Link href="/privacy"><a className="hover:text-foreground transition-colors">Privacy Policy</a></Link>
              <Link href="/terms"><a className="hover:text-foreground transition-colors">Terms of Service</a></Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
