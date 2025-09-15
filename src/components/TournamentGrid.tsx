import { Trophy, Users, Calendar, MapPin, Clock, Play } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

export function TournamentGrid() {
  const tournaments = [
    {
      id: 1,
      name: "Corporate Champions Cup 2024",
      organizer: "TechHub Corporate",
      status: "Live",
      teams: 8,
      matches: { completed: 24, total: 28 },
      startDate: "2024-03-15",
      endDate: "2024-04-15",
      venue: "Corporate Sports Complex",
      prize: "$50,000",
      description: "Premier inter-company cricket tournament featuring top corporate teams.",
      progress: 85
    },
    {
      id: 2,
      name: "Inter-Company Premier League",
      organizer: "Business Bay Authority",
      status: "Upcoming",
      teams: 12,
      matches: { completed: 0, total: 36 },
      startDate: "2024-04-20",
      endDate: "2024-05-20",
      venue: "Business Park Stadium",
      prize: "$75,000",
      description: "The largest corporate cricket championship in the region.",
      progress: 0
    },
    {
      id: 3,
      name: "Startup Cricket Championship",
      organizer: "Innovation District",
      status: "Registration",
      teams: 6,
      matches: { completed: 0, total: 15 },
      startDate: "2024-05-01",
      endDate: "2024-05-15",
      venue: "Innovation Park Ground",
      prize: "$25,000",
      description: "Exciting tournament exclusively for startup companies.",
      progress: 0
    },
    {
      id: 4,
      name: "Finance Sector Trophy",
      organizer: "Banking Association",
      status: "Completed",
      teams: 10,
      matches: { completed: 30, total: 30 },
      startDate: "2024-02-01",
      endDate: "2024-03-01",
      venue: "Financial District Ground",
      prize: "$40,000",
      description: "Annual tournament for financial sector companies.",
      progress: 100
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Live": return "destructive";
      case "Upcoming": return "default";
      case "Registration": return "secondary";
      case "Completed": return "outline";
      default: return "secondary";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Live": return <Play className="h-3 w-3" />;
      case "Upcoming": return <Clock className="h-3 w-3" />;
      case "Registration": return <Users className="h-3 w-3" />;
      case "Completed": return <Trophy className="h-3 w-3" />;
      default: return null;
    }
  };

  return (
    <section className="py-16 px-4 bg-muted/20">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Active Tournaments</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover and participate in exciting corporate cricket tournaments across various industries and skill levels.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {tournaments.map((tournament) => (
            <Card key={tournament.id} className="overflow-hidden hover:shadow-accent transition-all duration-300 hover:scale-[1.02]">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between mb-2">
                  <Badge variant={getStatusColor(tournament.status)} className="flex items-center gap-1">
                    {getStatusIcon(tournament.status)}
                    {tournament.status}
                  </Badge>
                  <div className="text-right">
                    <div className="text-sm font-bold text-cricket-gold">{tournament.prize}</div>
                    <div className="text-xs text-muted-foreground">Prize Pool</div>
                  </div>
                </div>
                <CardTitle className="text-lg leading-tight">{tournament.name}</CardTitle>
                <p className="text-sm text-muted-foreground">{tournament.description}</p>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Tournament Info */}
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-primary" />
                    <span>{tournament.teams} Teams</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-accent" />
                    <span>{tournament.matches.total} Matches</span>
                  </div>
                  <div className="flex items-center gap-2 col-span-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">{tournament.venue}</span>
                  </div>
                </div>

                {/* Progress */}
                {tournament.status === "Live" && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Tournament Progress</span>
                      <span className="font-medium">{tournament.matches.completed}/{tournament.matches.total}</span>
                    </div>
                    <Progress value={tournament.progress} className="h-2" />
                  </div>
                )}

                {/* Organizer */}
                <div className="pt-2 border-t">
                  <div className="text-xs text-muted-foreground mb-1">Organized by</div>
                  <div className="font-medium text-sm">{tournament.organizer}</div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 pt-2">
                  <Button 
                    variant={tournament.status === "Live" ? "cricket" : tournament.status === "Registration" ? "hero" : "secondary"} 
                    size="sm" 
                    className="flex-1"
                  >
                    {tournament.status === "Live" ? "Watch Live" : 
                     tournament.status === "Registration" ? "Register Team" :
                     tournament.status === "Upcoming" ? "View Details" : "View Results"}
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Trophy className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="hero" size="lg">
            <Trophy className="mr-2 h-5 w-5" />
            Create New Tournament
          </Button>
        </div>
      </div>
    </section>
  );
}