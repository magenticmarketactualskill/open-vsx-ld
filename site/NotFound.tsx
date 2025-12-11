import { Button } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";
import { Link } from "wouter";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <div className="w-24 h-24 rounded-full bg-destructive/10 flex items-center justify-center border border-destructive/20 mb-8 animate-in zoom-in duration-500">
        <AlertTriangle className="w-12 h-12 text-destructive" />
      </div>
      
      <h1 className="text-4xl md:text-6xl font-bold mb-4 font-mono">404</h1>
      <h2 className="text-2xl font-semibold mb-6">Page Not Found</h2>
      
      <p className="text-muted-foreground max-w-md mb-10 text-lg">
        The semantic node you are looking for does not exist in this context. It may have been moved or deleted.
      </p>
      
      <Link href="/">
        <Button size="lg" className="font-mono">
          Return Home
        </Button>
      </Link>
    </div>
  );
}
