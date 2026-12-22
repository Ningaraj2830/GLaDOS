import { useState, useEffect, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Target, AlertTriangle, Clock, Link, ArrowUpRight } from 'lucide-react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Badge,
  Button,
} from '@/components/ui';
import { EmptyState } from '@/components/ui/EmptyState';
import { opportunityApi, profileApi } from '@/services/api';

export default function Recommendations() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [minScore, setMinScore] = useState(0);
  const [eligibleOnly, setEligibleOnly] = useState(false);

  const loadMatches = useCallback(async () => {
    try {
      setLoading(true);
      const profilesRes = await profileApi.list();
      const profiles = profilesRes.data;
      if (profiles.length === 0) {
        setProfile(null);
        setMatches([]);
        setLoading(false);
        return;
      }
      setProfile(profiles[0]);

      const matchesRes = await opportunityApi.matchForProfile(profiles[0].id);
      const data = matchesRes.data || [];
      setMatches(data);
      setError(null);
    } catch (err) {
      setError(err.message || 'Failed to load recommendations');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadMatches();
  }, [loadMatches]);

  const filteredMatches = matches.filter((m) => {
    if (eligibleOnly && !m.match.eligible) return false;
    if (m.match.score < minScore) return false;
    return true;
  });

  if (loading) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-[#ffffff]">Recommended for Me</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <Card key={i}>
              <div className="h-48 flex items-center justify-center">
                <div className="animate-pulse bg-[#1e1e22] rounded-lg w-full h-full" />
              </div>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#ffffff]">Recommended for Me</h1>
          <p className="text-[#a1a1aa]">
            Opportunities matched to your profile and preferences
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={loadMatches}>
            <Clock size={16} className="mr-2" /> Refresh Matches
          </Button>
        </div>
      </div>

      {error && (
        <div className="p-3 rounded-md bg-[#7f1d1d]/10 border border-[#ef4444]/30 text-[#ef4444] text-sm">
          {error}
        </div>
      )}

      {!profile && (
        <EmptyState
          type="empty"
          title="No profile found"
          description="Create a profile first to get personalized recommendations."
          actionLabel="Create Profile"
          onAction={() => navigate('/profile')}
        />
      )}

      {profile && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Filters */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle>Filters</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-medium text-[#71717a]">Min Compatibility Score</label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={minScore}
                  onChange={(e) => setMinScore(Number(e.target.value))}
                  className="w-full h-2 bg-[#26262b] rounded-lg appearance-none cursor-pointer accent-[#6366f1]"
                />
                <div className="flex justify-between text-xs text-[#71717a] mt-1">
                  <span>0</span>
                  <span>{minScore}</span>
                  <span>100</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={eligibleOnly}
                  onChange={(e) => setEligibleOnly(e.target.checked)}
                  className="rounded border-[#26262b] text-[#6366f1] focus:ring-[#6366f1]"
                />
                <label className="text-sm text-[#a1a1aa] cursor-pointer">Eligible only</label>
              </div>
            </CardContent>
          </Card>

          {/* Recommendations List */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>
                {filteredMatches.length} Match{filteredMatches.length !== 1 ? 'es' : ''}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {filteredMatches.length === 0 ? (
                <EmptyState
                  type="notFound"
                  title="No matching opportunities"
                  description="Try lowering the minimum score or unchecking 'Eligible only'."
                />
              ) : (
                <div className="space-y-3">
                  {filteredMatches.map((match) => (
                    <RecommendationCard key={match.opportunity_id} match={match} navigate={navigate} />
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

function RecommendationCard({ match, navigate }) {
  const scoreColor =
    match.match.score >= 70
      ? 'text-[#22c55e]'
      : match.match.score >= 40
      ? 'text-[#eab308]'
      : 'text-[#ef4444]';

  return (
    <div className="p-4 rounded-lg border border-[#26262b] hover:bg-[#1e1e22] transition-colors group cursor-pointer" onClick={() => navigate(`/opportunities/${match.opportunity_id}`)}>
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1">
          <h4 className="font-semibold text-[#ffffff]">{match.match.score.toFixed(0)}% Match</h4>
          <p className="text-sm text-[#a1a1aa]">Opportunity ID: {match.opportunity_id}</p>
        </div>
        <Badge
          variant={match.match.eligible ? 'success' : 'danger'}
          className="text-xs"
        >
          {match.match.eligible ? 'Eligible' : 'Not Eligible'}
        </Badge>
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-[#71717a] uppercase">Matching Skills</span>
          <div className="flex flex-wrap gap-1">
            {match.match.matching_skills.map((skill) => (
              <Badge key={skill} variant="success" className="text-xs">
                {skill}
              </Badge>
            ))}
            {match.match.matching_skills.length === 0 && (
              <span className="text-xs text-[#71717a]">None</span>
            )}
          </div>
        </div>

        {match.match.missing_skills.length > 0 && (
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-[#71717a] uppercase">Missing Skills</span>
            <div className="flex flex-wrap gap-1">
              {match.match.missing_skills.map((skill) => (
                <Badge key={skill} variant="danger" className="text-xs">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        )}

        <div className="pt-2 border-t border-[#26262b]">
          <p className="text-xs font-medium text-[#71717a] mb-1">Why This Match</p>
          <ul className="text-sm text-[#a1a1aa] space-y-1 list-disc list-inside">
            {match.match.reasons.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
        </div>

        {match.match.concerns.length > 0 && (
          <div className="pt-2 border-t border-[#26262b]">
            <div className="flex items-start gap-2 mb-1">
              <AlertTriangle size={14} className="text-[#ef4444] mt-0.5" />
              <p className="text-xs font-medium text-[#ef4444]">Eligibility Concerns</p>
            </div>
            <ul className="text-sm text-[#a1a1aa] space-y-1 list-disc list-inside">
              {match.match.concerns.map((c, i) => (
                <li key={i}>{c}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
