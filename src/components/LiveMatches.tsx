import { Clock, MapPin, Trophy, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

export function LiveMatches() {
  const liveMatches = [
    {
      id: 1,
      status: "Live",
      tournament: "Corporate Champions Cup 2024",
      team1: { name: "TechCorp Warriors", score: "187/4", overs: "18.2" },
      team2: { name: "Finance Falcons", score: "156/8", overs: "20.0" },
      venue: "Silicon Valley Ground",
      target: "188 runs to win",
      crr: "10.23",
      rrr: "11.45"
    },
    {
      id: 2,
      status: "Upcoming",
      tournament: "Inter-Company Premier League",
      team1: { name: "Marketing Mavericks", score: "-", overs: "-" },
      team2: { name: "HR Heroes", score: "-", overs: "-" },
      venue: "Corporate Stadium",
      startTime: "3:30 PM",
      toss: "Not Done"
    },
    {
      id: 3,
      status: "Completed",
      tournament: "Business Bay Trophy",
      team1: { name: "Sales Strikers", score: "165/9", overs: "20.0" },
      team2: { name: "Operations Outfit", score: "142/7", overs: "20.0" },
      venue: "Business Park Ground",
      result: "Sales Strikers won by 23 runs",
      mom: "Rajesh Kumar (65* off 41)"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Live": return "destructive";
      case "Upcoming": return "secondary";
      case "Completed": return "default";
      default: return "secondary";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Live": return <div className="h-2 w-2 bg-destructive rounded-full animate-pulse" />;
      case "Upcoming": return <Clock className="h-3 w-3" />;
      case "Completed": return <Trophy className="h-3 w-3" />;
      default: return null;
    }
  };

  return (
    <section className="py-16 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Live Cricket Action</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Stay updated with real-time scores, upcoming fixtures, and match results across all tournaments.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {liveMatches.map((match) => (
            <Card key={match.id} className="overflow-hidden hover:shadow-accent transition-all duration-300">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <Badge variant={getStatusColor(match.status)} className="flex items-center gap-1">
                    {getStatusIcon(match.status)}
                    {match.status}
                  </Badge>
                  <div className="flex items-center text-xs text-muted-foreground">
                    <MapPin className="h-3 w-3 mr-1" />
                    {match.venue}
                  </div>
                </div>
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {match.tournament}
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Teams */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <div className="font-semibold text-sm">{match.team1.name}</div>
                    <div className="text-right">
                      <div className="font-bold">{match.team1.score}</div>
                      {match.team1.overs !== "-" && (
                        <div className="text-xs text-muted-foreground">({match.team1.overs} overs)</div>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <div className="font-semibold text-sm">{match.team2.name}</div>
                    <div className="text-right">
                      <div className="font-bold">{match.team2.score}</div>
                      {match.team2.overs !== "-" && (
                        <div className="text-xs text-muted-foreground">({match.team2.overs} overs)</div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Match Info */}
                {match.status === "Live" && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">Target: {match.target}</span>
                      <span className="text-accent font-medium">CRR: {match.crr}</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">Required Rate: {match.rrr}</span>
                      <span className="text-primary">Need 1 from 10 balls</span>
                    </div>
                    <Progress value={65} className="h-2" />
                  </div>
                )}

                {match.status === "Upcoming" && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Start Time:</span>
                      <span className="font-medium">{match.startTime}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Toss:</span>
                      <span>{match.toss}</span>
                    </div>
                  </div>
                )}

                {match.status === "Completed" && (
                  <div className="space-y-2">
                    <div className="text-sm font-medium text-primary">{match.result}</div>
                    <div className="text-xs text-muted-foreground">
                      Player of the Match: {match.mom}
                    </div>
                  </div>
                )}

                <div className="flex gap-2 pt-2">
                  <Button variant="cricket" size="sm" className="flex-1">
                    {match.status === "Live" ? "Watch Live" : match.status === "Upcoming" ? "Preview" : "Scorecard"}
                  </Button>
                  <Button variant="ghost" size="sm">
                    <TrendingUp className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-8">
          <Button variant="pitch-outline" size="lg">
            View All Matches
          </Button>
        </div>
      </div>
    </section>
  );
}