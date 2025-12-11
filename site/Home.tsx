import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Box, Code2, Database, Layers, Network, Share2, ShieldCheck, Zap } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  return (
    <div className="flex flex-col gap-0">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-16 pb-32">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/hero-network.jpg" 
            alt="Semantic Network Background" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,var(--background)_100%)]"></div>
        </div>

        <div className="container relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto px-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-mono mb-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            v1.0 Now Available
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-100">
            Semantic Plugin <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-cyan-400 to-secondary glow-text">
              Collaboration
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
            Open-VSX-LD refines the Open VSX Registry with linked data capabilities. 
            Enable plugins to understand, validate, and collaborate through shared semantic metadata.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 font-mono h-12 px-8 text-base shadow-[0_0_20px_-5px_var(--color-primary)]">
              Get Started <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button size="lg" variant="outline" className="border-white/20 bg-white/5 hover:bg-white/10 hover:text-white font-mono h-12 px-8 text-base backdrop-blur-sm">
              Read Documentation
            </Button>
          </div>

          {/* Code Snippet Preview */}
          <div className="mt-16 w-full max-w-3xl rounded-lg border border-white/10 bg-black/50 backdrop-blur-md shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-500">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-white/5">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
              </div>
              <span className="ml-2 text-xs font-mono text-muted-foreground">plugin-manifest.json</span>
            </div>
            <div className="p-6 text-left overflow-x-auto">
              <pre className="font-mono text-sm leading-relaxed">
                <span className="text-purple-400">{"{"}</span>
                <br />
                <span className="text-blue-400">  "jsonrpc"</span>: <span className="text-green-400">"2.0"</span>,
                <br />
                <span className="text-blue-400">  "method"</span>: <span className="text-green-400">"getUser"</span>,
                <br />
                <span className="text-blue-400">  "params"</span>: <span className="text-purple-400">{"{"}</span>
                <br />
                <span className="text-blue-400">    "@context"</span>: <span className="text-purple-400">{"{"}</span>
                <br />
                <span className="text-blue-400">      "id"</span>: <span className="text-green-400">"@id"</span>,
                <br />
                <span className="text-blue-400">      "User"</span>: <span className="text-green-400">"http://example.org/User"</span>
                <br />
                <span className="text-purple-400">    {"}"}</span>,
                <br />
                <span className="text-blue-400">    "@type"</span>: <span className="text-green-400">"User"</span>,
                <br />
                <span className="text-blue-400">    "userId"</span>: <span className="text-orange-400">123</span>
                <br />
                <span className="text-purple-400">  {"}"}</span>
                <br />
                <span className="text-purple-400">{"}"}</span>
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features Grid */}
      <section className="py-24 relative bg-background">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Open-VSX-LD?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We've enhanced the standard extension registry with semantic technologies to create a smarter development ecosystem.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard 
              icon={<Network className="w-6 h-6 text-primary" />}
              title="Semantic Collaboration"
              description="Plugins communicate through JSON-RPC-LD, enabling them to understand each other's data structures and collaborate on shared tasks."
            />
            <FeatureCard 
              icon={<Database className="w-6 h-6 text-secondary" />}
              title="Per-File Metadata"
              description="Attach JSON-LD metadata to files and folders. Plugins read and write shared state to coordinate behavior across the workspace."
            />
            <FeatureCard 
              icon={<ShieldCheck className="w-6 h-6 text-green-400" />}
              title="SHACL Validation"
              description="Define structure and constraints with SHACL shapes. Ensure type safety and valid interactions between different plugins."
            />
            <FeatureCard 
              icon={<Layers className="w-6 h-6 text-blue-400" />}
              title="Backward Compatible"
              description="Fully compatible with the VS Code extension API. Existing extensions work without modification while new ones gain superpowers."
            />
            <FeatureCard 
              icon={<Share2 className="w-6 h-6 text-purple-400" />}
              title="Open Standard"
              description="Built on W3C recommendations including JSON-LD and JSON-RPC. Vendor-neutral and designed for the open web."
            />
            <FeatureCard 
              icon={<Code2 className="w-6 h-6 text-orange-400" />}
              title="Seamless Upgrade"
              description="Provides a clear upgrade path from Open VSX. Registries can adopt semantic capabilities incrementally."
            />
          </div>
        </div>
      </section>

      {/* Visual Explanation Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-secondary/5"></div>
        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="relative rounded-xl overflow-hidden border border-white/10 shadow-2xl glow-box group">
                <img 
                  src="/images/plugin-collaboration.jpg" 
                  alt="Plugin Collaboration Visualization" 
                  className="w-full h-auto transform transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-6">
                  <div className="inline-flex items-center gap-2 px-2 py-1 rounded bg-black/50 backdrop-blur text-xs font-mono text-primary border border-primary/30 mb-2">
                    <Zap className="w-3 h-3" /> Live Interaction
                  </div>
                  <h3 className="text-xl font-bold text-white">Intelligent Data Flow</h3>
                </div>
              </div>
            </div>
            
            <div className="order-1 lg:order-2 space-y-8">
              <h2 className="text-3xl md:text-4xl font-bold">
                From Silos to <br />
                <span className="text-secondary">Connected Intelligence</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Traditional IDE extensions operate in isolation, unaware of each other's insights. Open-VSX-LD breaks down these walls.
              </p>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/20 shrink-0">
                    <Box className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-1">Shared Understanding</h4>
                    <p className="text-muted-foreground text-sm">A linter can share analysis with a formatter, which can then make context-aware decisions based on the semantic meaning of the code.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center border border-secondary/20 shrink-0">
                    <Network className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-1">Constrained Hierarchies</h4>
                    <p className="text-muted-foreground text-sm">Build plugin hierarchies where higher-level tools compose lower-level ones in semantically meaningful, type-safe ways.</p>
                  </div>
                </div>
              </div>
              
              <Button variant="link" className="text-primary p-0 h-auto font-mono hover:text-primary/80">
                Explore Use Cases <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/ecosystem-grid.jpg" 
            alt="Ecosystem Grid" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/90 to-transparent"></div>
        </div>
        
        <div className="container relative z-10 text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to upgrade your registry?</h2>
          <p className="text-xl text-muted-foreground mb-10">
            Join the semantic revolution. Deploy Open-VSX-LD today and unlock the future of IDE plugin collaboration.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-black hover:bg-white/90 font-mono h-14 px-8 text-lg">
              Deploy Now
            </Button>
            <Button size="lg" variant="outline" className="border-white/20 bg-transparent hover:bg-white/10 text-white font-mono h-14 px-8 text-lg">
              View on GitHub
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <Card className="bg-card/30 border-white/5 backdrop-blur-sm hover:bg-card/50 transition-colors duration-300 group">
      <CardHeader>
        <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center border border-white/10 mb-4 group-hover:border-primary/30 group-hover:bg-primary/10 transition-all duration-300">
          {icon}
        </div>
        <CardTitle className="text-xl group-hover:text-primary transition-colors">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription className="text-base leading-relaxed">
          {description}
        </CardDescription>
      </CardContent>
    </Card>
  );
}
