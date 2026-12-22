import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowUpRight,
  Clock,
  Target,
  Users,
  BarChart3,
  User,
  Briefcase,
  Globe,
  RefreshCw,
} from 'lucide-react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  StatCard,
  Button,
  Badge,
} from '@/components/ui';
import { EmptyState } from '@/components/ui/EmptyState';
import Skeleton from '@/components/ui/Skeleton';
import { profileApi, opportunityApi } from '@/services/api';

export default function Dashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalOpportunities: 0,
    matchingOpportunities: 0,
    highCompatibility: 0,
    upcomingDeadlines: 0,
  });
  const [recentOpportunities, setRecentOpportunities] = useState([]);
  const [matches, setMatches] = useState([]);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      // Load profiles to get the first profile ID
      const profilesRes = await profileApi.list();
      const profiles = profilesRes.data;
      if (profiles.length === 0) {
        setStats({
          totalOpportunities: 0,
          matchingOpportunities: 0,
          highCompatibility: 0,
          upcomingDeadlines: 0,
        });
        setRecentOpportunities([]);
        setMatches([]);
        setProfile(null);
        setError(null);
        return;
      }
      const profileId = profiles[0].id;
      setProfile(profiles[0]);

      // Load opportunities
      const oppsRes = await opportunityApi.list({ limit: 50 });
      const opportunities = oppsRes.data.items || [];
      setRecentOpportunities(opportunities.slice(0, 5));

      // Load matches for the profile
      const matchesRes = await opportunityApi.matchForProfile(profileId);
      const matchData = matchesRes.data || [];

      const totalOpportunities = opportunities.length;
      const activeOpportunities = opportunities.filter((o) => o.is_active);
      const matchingOpportunities = matchData.filter((m) => m.match.eligible).length;
      const highCompatibility = matchData.filter((m) => m.match.score >= 70).length;
      const now = new Date();
      const upcomingDeadlines = activeOpportunities.filter((o) => {
        if (!o.application_deadline) return false;
        const deadline = new Date(o.application_deadline);
        return deadline > now;
      }).length;

      setStats({
        totalOpportunities,
        matchingOpportunities,
        highCompatibility,
        upcomingDeadlines,
      });
      setMatches(matchData.slice(0, 5));
      setError(null);
    } catch (err) {
      setError(err.message || 'Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleRefresh = () => {
    loadData();
  };

  const getCategoryColor = (category) => {
    const colors = {
      internship: 'bg-[#4338ca]/10 text-[#818cf8]',
      'full-time': 'bg-[#166534]/10 text-[#22c55e]',
      'part-time': 'bg-[#78350f]/10 text-[#eab308]',
      scholarship: 'bg-[#7f1d1d]/10 text-[#ef4444]',
      fellowship: 'bg-[#581c87]/10 text-[#a855f7]',
      hackathon: 'bg-[#0f766e]/10 text-[#22d3ee]',
    };
    return colors[category?.toLowerCase()] || 'bg-[#333338] text-[#a1a1aa]';
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-[#ffffff]">Dashboard</h1>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map(() => (
            <Card key={Math.random()}>
              <div className="flex items-center gap-4">
                <Skeleton className="w-10 h-10 rounded-full" />
                <div className="space-y-2">
                  <Skeleton className="h-8 w-3/4" />
                  <Skeleton className="h-5 w-full" />
                </div>
              </div>
            </Card>
          ))}
        </div>
        <div className="space-y-4">
          <SkeletonList count={3} />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#ffffff]">Dashboard</h1>
          <p className="text-[#a1a1aa]">
            Your opportunity intelligence overview{profile ? ` for {profile.full_name}` : ''}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" onClick={handleRefresh}>
            <RefreshCw size={16} className="mr-2" /> Refresh
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate('/opportunities')}
          >
            View All Opportunities
          </Button>
        </div>
      </div>

      {error && (
        <div className="p-3 rounded-md bg-[#7f1d1d]/10 border border-[#ef4444]/30 text-[#ef4444] text-sm">
          {error}
        </div>
      )}

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Opportunities"
          value={stats.totalOpportunities}
          icon={Users}
        />
        <StatCard
          title="Matching Your Profile"
          value={stats.matchingOpportunities}
          icon={Target}
        />
        <StatCard
          title="High Compatibility (70+)"
          value={stats.highCompatibility}
          icon={BarChart3}
        />
        <StatCard
          title="Upcoming Deadlines"
          value={stats.upcomingDeadlines}
          icon={Clock}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recommended Opportunities */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recommended for You</CardTitle>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate('/recommendations')}
            >
              View All Recommendations
            </Button>
          </CardHeader>
          <CardContent>
            {matches.length === 0 ? (
              <EmptyState
                type="empty"
                title="No recommendations yet"
                description="Create a profile and add opportunities to see personalized matches."
                actionLabel="Add Opportunities"
                onAction={() => navigate('/opportunities')}
              />
            ) : (
              <div className="space-y-3">
                {matches.map((match) => {
                  const opp = recentOpportunities.find((o) => o.id === match.opportunity_id);
                  if (!opp) return null;
                  const scoreColor =
                    match.match.score >= 70
                      ? 'text-[#22c55e]'
                      : match.match.score >= 40
                      ? 'text-[#eab308]'
                      : 'text-[#ef4444]';
                  return (
                    <div
                      key={match.opportunity_id}
                      className="flex items-start justify-between gap-3 p-3 rounded-lg border border-[#26262b] hover:bg-[#1e1e22] transition-colors"
                    >
                      <div className="flex-1">
                        <h4 className="font-medium text-[#ffffff]">{opp.title}</h4>
                        <p className="text-sm text-[#a1a1aa]">{opp.organization}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-xs font-medium text-[#71717a]">
                            {opp.category}
                          </span>
                          <span className="text-xs font-medium text-[#71717a]">
                            {opp.location || 'Remote'}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 mt-2">
                          <span className={`text-xs font-bold ${scoreColor}`}>
                            {match.match.score.toFixed(0)}% Match
                          </span>
                          <Badge
                            variant={match.match.eligible ? 'success' : 'danger'}
                            className="text-xs"
                          >
                            {match.match.eligible ? 'Eligible' : 'Not Eligible'}
                          </Badge>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => navigate(`/opportunities/${match.opportunity_id}`)}
                      >
                        <ArrowUpRight size={14} />
                      </Button>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button
              variant="outline"
              className="w-full text-left justify-between"
              onClick={() => navigate('/profile')}
            >
              <span>Manage Profile</span>
              <User size={16} />
            </Button>
            <Button
              variant="outline"
              className="w-full text-left justify-between"
              onClick={() => navigate('/opportunities')}
            >
              <span>Browse Opportunities</span>
              <Briefcase size={16} />
            </Button>
            <Button
              variant="outline"
              className="w-full text-left justify-between"
              onClick={() => navigate('/skill-gaps')}
            >
              <span>Review Skill Gaps</span>
              <Globe size={16} />
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


function SkeletonList({ count = 3 }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="flex gap-3 h-12">
          <div className="w-12 h-12 animate-pulse bg-[#1e1e22] rounded-md" />
          <div className="flex-1 space-y-2">
            <div className="h-4 w-3/4 animate-pulse bg-[#1e1e22] rounded" />
            <div className="h-3 w-full animate-pulse bg-[#1e1e22] rounded" />
          </div>
        </div>
      ))}
    </div>
  );
}
