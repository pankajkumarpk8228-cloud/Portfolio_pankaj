import { Link } from "wouter";
import { Home, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="font-mono text-8xl md:text-9xl font-bold text-neon-cyan neon-glow-cyan mb-8">
          404
        </div>
        
        <h1 className="font-mono text-2xl md:text-3xl font-semibold text-foreground mb-4">
          Page Not Found
        </h1>
        
        <p className="text-muted-foreground mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/">
            <a data-testid="button-go-home">
              <Button className="font-mono">
                <Home className="w-4 h-4 mr-2" />
                Go Home
              </Button>
            </a>
          </Link>
          <Button 
            variant="outline" 
            onClick={() => window.history.back()}
            className="font-mono"
            data-testid="button-go-back"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Go Back
          </Button>
        </div>
        
        <div className="mt-16 relative">
          <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-32 h-32 bg-neon-pink/10 rounded-full blur-3xl" />
          <div className="absolute -top-4 left-1/4 w-24 h-24 bg-neon-cyan/10 rounded-full blur-2xl" />
        </div>
      </div>
    </div>
  );
}
