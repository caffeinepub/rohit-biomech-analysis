import { Outlet, Link, useNavigate } from '@tanstack/react-router';
import { Activity, Upload, LayoutDashboard, Heart } from 'lucide-react';
import { Button } from './ui/button';

export default function Layout() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <Activity className="w-8 h-8 text-chart-1" />
              <div>
                <h1 className="text-xl font-bold text-foreground">ROHIT BIOMECH ANALYSIS</h1>
                <p className="text-xs text-muted-foreground">Professional Cricket Analysis</p>
              </div>
            </Link>
            <nav className="flex items-center gap-2">
              <Button variant="ghost" size="sm" onClick={() => navigate({ to: '/' })}>
                <Activity className="w-4 h-4 mr-2" />
                Home
              </Button>
              <Button variant="ghost" size="sm" onClick={() => navigate({ to: '/upload' })}>
                <Upload className="w-4 h-4 mr-2" />
                Upload
              </Button>
              <Button variant="ghost" size="sm" onClick={() => navigate({ to: '/dashboard' })}>
                <LayoutDashboard className="w-4 h-4 mr-2" />
                Dashboard
              </Button>
            </nav>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-border bg-card/30 backdrop-blur-sm mt-auto">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} ROHIT BIOMECH ANALYSIS. All rights reserved.
            </p>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>Built with</span>
              <Heart className="w-4 h-4 text-destructive fill-destructive" />
              <span>using</span>
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                  typeof window !== 'undefined' ? window.location.hostname : 'rohit-biomech'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-foreground hover:text-chart-1 transition-colors"
              >
                caffeine.ai
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
