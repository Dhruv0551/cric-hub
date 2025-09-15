import { Trophy, TrendingUp, TrendingDown, Medal } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export function PointsTable() {
  const pointsData = [
    {
      position: 1,
      team: "TechCorp Warriors",
      matches: 8,
      won: 7,
      lost: 1,
      tied: 0,
      points: 14,
      nrr: "+1.45",
      trend: "up",
      logo: "TW"
    },
    {
      position: 2,
      team: "Finance Falcons",
      matches: 8,
      won: 6,
      lost: 2,
      tied: 0,
      points: 12,
      nrr: "+0.89",
      trend: "up",
      logo: "FF"
    },
    {
      position: 3,
      team: "Marketing Mavericks",
      matches: 7,
      won: 5,
      lost: 2,
      tied: 0,
      points: 10,
      nrr: "+0.34",
      trend: "same",
      logo: "MM"
    },
    {
      position: 4,
      team: "Sales Strikers",
      matches: 8,
      won: 4,
      lost: 4,
      tied: 0,
      points: 8,
      nrr: "-0.12",
      trend: "down",
      logo: "SS"
    },
    {
      position: 5,
      team: "HR Heroes",
      matches: 7,
      won: 3,
      lost: 4,
      tied: 0,
      points: 6,
      nrr: "-0.45",
      trend: "down",
      logo: "HH"
    },
    {
      position: 6,
      team: "Operations Outfit",
      matches: 8,
      won: 2,
      lost: 6,
      tied: 0,
      points: 4,
      nrr: "-0.78",
      trend: "down",
      logo: "OO"
    }
  ];

  const getPositionIcon = (position: number) => {
    switch (position) {
      case 1: return <Trophy className="h-4 w-4 text-victory-gold" />;
      case 2: return <Medal className="h-4 w-4 text-muted-foreground" />;
      case 3: return <Medal className="h-4 w-4 text-accent" />;
      default: return <span className="text-sm font-medium">{position}</span>;
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up": return <TrendingUp className="h-3 w-3 text-primary" />;
      case "down": return <TrendingDown className="h-3 w-3 text-destructive" />;
      default: return <div className="h-3 w-3" />;
    }
  };

  const getPositionBadge = (position: number) => {
    if (position <= 4) return "default";
    return "secondary";
  };

  return (
    <section className="py-16 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Tournament Standings</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Current points table and team rankings across all active tournaments.
          </p>
        </div>

        <Card className="overflow-hidden">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="h-5 w-5 text-primary" />
              Corporate Champions Cup 2024
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead className="w-16">Pos</TableHead>
                    <TableHead>Team</TableHead>
                    <TableHead className="text-center">M</TableHead>
                    <TableHead className="text-center">W</TableHead>
                    <TableHead className="text-center">L</TableHead>
                    <TableHead className="text-center">T</TableHead>
                    <TableHead className="text-center">Pts</TableHead>
                    <TableHead className="text-center">NRR</TableHead>
                    <TableHead className="w-16"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pointsData.map((team) => (
                    <TableRow key={team.position} className="hover:bg-muted/30 transition-colors">
                      <TableCell className="font-medium">
                        <div className="flex items-center gap-2">
                          {getPositionIcon(team.position)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-primary text-white text-xs font-bold">
                            {team.logo}
                          </div>
                          <div>
                            <div className="font-medium">{team.team}</div>
                            {team.position <= 4 && (
                              <Badge variant={getPositionBadge(team.position)} className="text-xs mt-1">
                                Qualified
                              </Badge>
                            )}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-center font-medium">{team.matches}</TableCell>
                      <TableCell className="text-center text-primary font-medium">{team.won}</TableCell>
                      <TableCell className="text-center text-destructive">{team.lost}</TableCell>
                      <TableCell className="text-center">{team.tied}</TableCell>
                      <TableCell className="text-center font-bold text-lg">{team.points}</TableCell>
                      <TableCell className={`text-center font-medium ${team.nrr.startsWith('+') ? 'text-primary' : 'text-destructive'}`}>
                        {team.nrr}
                      </TableCell>
                      <TableCell className="text-center">
                        {getTrendIcon(team.trend)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            
            <div className="p-6 bg-muted/20 border-t">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Trophy className="h-4 w-4 text-victory-gold" />
                  <span className="text-muted-foreground">Winner</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="default" className="text-xs">Qualified</Badge>
                  <span className="text-muted-foreground">Top 4 qualify for playoffs</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  Last updated: 2 minutes ago
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}