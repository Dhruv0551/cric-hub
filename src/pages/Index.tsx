import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { LiveMatches } from "@/components/LiveMatches";
import { PointsTable } from "@/components/PointsTable";
import { TournamentGrid } from "@/components/TournamentGrid";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <LiveMatches />
        <TournamentGrid />
        <PointsTable />
      </main>
      <footer className="bg-card border-t py-12 px-4">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-primary">
              <span className="text-white font-bold text-sm">CPL</span>
            </div>
            <span className="text-lg font-bold">Corporate Premier League</span>
          </div>
          <p className="text-muted-foreground mb-6">
            Elevating corporate cricket to new heights with professional tournament management.
          </p>
          <div className="text-sm text-muted-foreground">
            © 2024 Corporate Premier League. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
