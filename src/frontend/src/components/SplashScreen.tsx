import { useEffect, useState } from 'react';

export default function SplashScreen() {
  const [fadeIn, setFadeIn] = useState(false);

  useEffect(() => {
    setFadeIn(true);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{ backgroundImage: 'url(/assets/generated/splash-bg.dim_1920x1080.png)' }}
      />
      <div
        className={`relative z-10 text-center transition-all duration-1000 ${
          fadeIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-chart-1 via-chart-2 to-chart-3 bg-clip-text text-transparent">
          ROHIT BIOMECH ANALYSIS
        </h1>
        <div className="flex items-center justify-center gap-2 text-xl md:text-2xl text-muted-foreground">
          <span>Created by</span>
          <span className="font-semibold text-foreground">ROHIT YADAV</span>
        </div>
        <div className="mt-8 flex justify-center">
          <div className="w-16 h-1 bg-gradient-to-r from-chart-1 to-chart-3 rounded-full animate-pulse" />
        </div>
      </div>
    </div>
  );
}
