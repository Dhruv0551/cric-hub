import { Trophy, Users, Calendar, BarChart3, Play, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function HeroSection() {
  const stats = [
    { label: "Active Tournaments", value: "12", icon: Trophy, color: "text-cricket-gold" },
    { label: "Registered Teams", value: "48", icon: Users, color: "text-primary" },
    { label: "Matches Played", value: "156", icon: Calendar, color: "text-accent" },
    { label: "Total Players", value: "384", icon: BarChart3, color: "text-pitch-green" },
  ];

  return (
    <section className="relative py-20 px-4 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-hero opacity-10" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMwMDAiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiI+PC9jaXJjbGU+PC9nPjwvZz48L3N2Zz4=')] opacity-20" />
      
      <div className="container mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-4 py-2 mb-6">
            <Trophy className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">Corporate Cricket Excellence</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-hero bg-clip-text text-transparent">
              Corporate Premier League
            </span>
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Transform your inter-company cricket tournaments with professional management, 
            live scoring, and comprehensive analytics. Build stronger teams, stronger bonds.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button variant="hero" size="lg" className="group">
              <Play className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
              Start Tournament
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="pitch-outline" size="lg">
              View Live Matches
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="border-0 shadow-primary hover:shadow-accent transition-all duration-300 hover:scale-105">
                <CardContent className="p-6 text-center">
                  <div className="flex justify-center mb-4">
                    <div className="p-3 rounded-full bg-gradient-primary">
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                  </div>
                  <div className="text-3xl font-bold mb-2 text-foreground">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Quick Actions */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-l-4 border-l-primary hover:shadow-primary transition-all duration-300">
            <CardContent className="p-6">
              <Trophy className="h-8 w-8 text-primary mb-4" />
              <h3 className="text-lg font-semibold mb-2">Create Tournament</h3>
              <p className="text-muted-foreground mb-4">Set up a new cricket tournament with custom rules and team management.</p>
              <Button variant="cricket" size="sm">Get Started</Button>
            </CardContent>
          </Card>
          
          <Card className="border-l-4 border-l-accent hover:shadow-accent transition-all duration-300">
            <CardContent className="p-6">
              <Users className="h-8 w-8 text-accent mb-4" />
              <h3 className="text-lg font-semibold mb-2">Manage Teams</h3>
              <p className="text-muted-foreground mb-4">Register your company team and manage player profiles and statistics.</p>
              <Button variant="cricket" size="sm">Manage Now</Button>
            </CardContent>
          </Card>
          
          <Card className="border-l-4 border-l-cricket-gold hover:shadow-gold transition-all duration-300">
            <CardContent className="p-6">
              <BarChart3 className="h-8 w-8 text-cricket-gold mb-4" />
              <h3 className="text-lg font-semibold mb-2">Live Scoring</h3>
              <p className="text-muted-foreground mb-4">Real-time ball-by-ball scoring with automatic statistics and rankings.</p>
              <Button variant="victory" size="sm">Score Match</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}