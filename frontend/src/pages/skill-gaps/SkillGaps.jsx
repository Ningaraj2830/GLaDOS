import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { GitBranch, AlertTriangle, Code, ArrowRight } from 'lucide-react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Badge,
  Button,
} from '@/components/ui';
import { EmptyState } from '@/components/ui/EmptyState';
import { opportunityApi, profileApi, skillApi } from '@/services/api';

export default function SkillGaps() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [profileSkills, setProfileSkills] = useState([]);
  const [opportunities, setOpportunities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      const [profilesRes, skillsRes, oppsRes] = await Promise.all([
        profileApi.list(),
        null,
        opportunityApi.list({ limit: 100 }),
      ]);
      const profiles = profilesRes.data;
      if (profiles.length === 0) {
        setProfile(null);
        setLoading(false);
        return;
      }
      setProfile(profiles[0]);

      const skillsRes2 = await skillApi.listByProfile(profiles[0].id);
      setProfileSkills(skillsRes2.data);

      const opps = oppsRes.data.items || [];
      setOpportunities(opps);
      setError(null);
    } catch (err) {
      setError(err.message || 'Failed to load skill gap data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  if (loading) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-[#ffffff]">Skill Gaps</h1>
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

  if (!profile) {
    return (
      <EmptyState
        type="empty"
        title="No profile found"
        description="Create a profile first to analyze skill gaps."
        actionLabel="Create Profile"
        onAction={() => navigate('/profile')}
      />
    );
  }

  // Compute skill gaps: skills required by opportunities that the user doesn't have
  const userSkills = new Set(
    profileSkills.map((s) => s.name.toLowerCase())
  );

  const gapSkills = new Map();
  opportunities.forEach((opp) => {
    const requiredSkills = opp.required_skills
      ? opp.required_skills.split(',').map((s) => s.trim())
      : [];
    requiredSkills.forEach((skill) => {
      const key = skill.toLowerCase();
      if (!userSkills.has(key)) {
        if (!gapSkills.has(key)) {
          gapSkills.set(key, { name: skill, count: 0, opportunities: [] });
        }
        const entry = gapSkills.get(key);
        entry.count++;
        entry.opportunities.push(opp);
      }
    });
  });

  const sortedGaps = Array.from(gapSkills.values()).sort(
    (a, b) => b.count - a.count
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#ffffff]">Skill Gaps</h1>
          <p className="text-[#a1a1aa]">
            Skills you're missing based on available opportunities
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => navigate('/profile')}
        >
          Edit Profile Skills
        </Button>
      </div>

      {error && (
        <div className="p-3 rounded-md bg-[#7f1d1d]/10 border border-[#ef4444]/30 text-[#ef4444] text-sm">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Your Skills */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Code size={18} className="text-[#6366f1]" />
              <CardTitle>Your Skills</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            {profileSkills.length === 0 ? (
              <EmptyState
                type="empty"
                title="No skills added"
                description="Add skills to your profile to see gap analysis."
                actionLabel="Add Skills"
                onAction={() => navigate('/profile')}
              />
            ) : (
              <div className="flex flex-wrap gap-2">
                {profileSkills.map((s) => (
                  <Badge
                    key={s.id}
                    variant="info"
                    className="text-xs"
                  >
                    {s.name}
                  </Badge>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Skill Gaps */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center gap-2">
              <AlertTriangle size={18} className="text-[#ef4444]" />
              <CardTitle>Missing Skills (by demand)</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            {sortedGaps.length === 0 ? (
              <div className="text-center py-8 text-[#a1a1aa]">
                No skill gaps detected. Your profile matches all available opportunities!
              </div>
            ) : (
              <div className="space-y-3">
                {sortedGaps.map((gap) => (
                  <div
                    key={gap.name}
                    className="flex items-center justify-between gap-3 p-3 rounded-lg border border-[#26262b] hover:bg-[#1e1e22] transition-colors"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-[#ffffff]">{gap.name}</span>
                        <Badge variant="warning" className="text-xs">
                          {gap.count} opportunity{gap.count !== 1 ? 'ies' : ''}
                        </Badge>
                      </div>
                      <div className="w-full bg-[#26262b] rounded-full h-2">
                        <div
                          className="bg-[#ef4444] h-2 rounded-full transition-all duration-500"
                          style={{
                            width: `${Math.min(100, (gap.count / sortedGaps[0].count)) * 100}%`,
                          }}
                        />
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      <ArrowRight size={14} />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
