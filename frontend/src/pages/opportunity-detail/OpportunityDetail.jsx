import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowUpRight,
  Clock,
  Link,
  Target,
  AlertTriangle,
  Edit3,
  Trash2,
} from 'lucide-react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Badge,
  Button,
} from '@/components/ui';
import { EmptyState } from '@/components/ui/EmptyState';
import { opportunityApi } from '@/services/api';

export default function OpportunityDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [opportunity, setOpportunity] = useState(null);
  const [match, setMatch] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadOpportunity = useCallback(async () => {
    try {
      setLoading(true);
      const [oppRes, matchRes] = await Promise.all([
        opportunityApi.get(id),
        opportunityApi.matchSingle(id, 'current'),
      ]);
      setOpportunity(oppRes.data);
      setMatch(matchRes.data.match);
      setError(null);
    } catch (err) {
      setError(err.message || 'Failed to load opportunity');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadOpportunity();
  }, [loadOpportunity]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-16">
        <div className="w-10 h-10 border-2 border-[#26262b] border-t-[#6366f1] rounded-full animate-spin mb-3" />
        <p className="text-sm text-[#a1a1aa]">Loading opportunity...</p>
      </div>
    );
  }

  if (!opportunity) {
    return (
      <EmptyState
        type="notFound"
        title="Opportunity not found"
        description="The requested opportunity does not exist."
        actionLabel="Back to Opportunities"
        onAction={() => navigate('/opportunities')}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#ffffff]">{opportunity.title}</h1>
          <p className="text-[#a1a1aa]">{opportunity.organization}</p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate('/opportunities')}
          >
            Back to List
          </Button>
          {opportunity.application_url && (
            <a
              href={opportunity.application_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[#6366f1] text-white px-4 py-2 rounded-md font-medium hover:bg-[#4f46e5] transition-colors"
            >
              <ArrowUpRight size={16} /> Apply Now
            </a>
          )}
        </div>
      </div>

      {error && (
        <div className="p-3 rounded-md bg-[#7f1d1d]/10 border border-[#ef4444]/30 text-[#ef4444] text-sm">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Details */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Description</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-[#ffffff] whitespace-pre-line">
                {opportunity.description || 'No description available.'}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Opportunity Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <DetailRow label="Category" value={opportunity.category || '—'} />
              <DetailRow label="Type" value={opportunity.opportunity_type || '—'} />
              <DetailRow label="Location" value={opportunity.location || '—'} />
              <DetailRow label="Work Arrangement" value={opportunity.remote_type || '—'} />
              <DetailRow label="Compensation" value={opportunity.stipend_salary || 'Not listed'} />
              <DetailRow label="Experience" value={opportunity.experience_requirements || '—'} />
              <DetailRow label="Education" value={opportunity.education_requirements || '—'} />
              <DetailRow label="Source" value={opportunity.source_name || '—'} />
              {opportunity.publication_date && (
                <DetailRow
                  label="Published"
                  value={new Date(opportunity.publication_date).toLocaleDateString()}
                />
              )}
              {opportunity.application_deadline && (
                <DetailRow
                  label="Application Deadline"
                  value={new Date(opportunity.application_deadline).toLocaleDateString()}
                />
              )}
            </CardContent>
          </Card>

          {opportunity.eligibility_criteria && (
            <Card>
              <CardHeader>
                <CardTitle>Eligibility Criteria</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-[#ffffff] whitespace-pre-line">
                  {opportunity.eligibility_criteria}
                </p>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Right: Skills & Matching */}
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Required Skills</CardTitle>
            </CardHeader>
            <CardContent>
              {opportunity.skills?.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {opportunity.skills.map((s) => (
                    <Badge
                      key={s.id}
                      variant={s.is_required ? 'danger' : 'info'}
                      className="text-xs"
                    >
                      {s.skill_name}
                      {s.is_required && ' (Required)'}
                    </Badge>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-[#a1a1aa]">No skills specified.</p>
              )}
            </CardContent>
          </Card>

          {match && (
            <Card>
              <CardHeader>
                <CardTitle>Match Analysis</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#a1a1aa]">Compatibility Score</span>
                    <span className="text-lg font-bold text-[#ffffff]">
                      {match.score.toFixed(0)}%
                    </span>
                  </div>
                  <div className="w-full bg-[#26262b] rounded-full h-2">
                    <div
                      className="bg-[#6366f1] h-2 rounded-full transition-all duration-500"
                      style={{ width: `${match.score}%` }}
                    />
                  </div>
                </div>
                <Badge
                  variant={match.eligible ? 'success' : 'danger'}
                  className="text-xs"
                >
                  {match.eligible ? 'Eligible' : 'Not Eligible'}
                </Badge>

                {match.matching_skills.length > 0 && (
                  <div className="pt-2 border-t border-[#26262b]">
                    <p className="text-xs font-medium text-[#71717a] mb-1">Matching Skills</p>
                    <div className="flex flex-wrap gap-1">
                      {match.matching_skills.map((s) => (
                        <Badge key={s} variant="success" className="text-xs">
                          {s}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {match.missing_skills.length > 0 && (
                  <div className="pt-2 border-t border-[#26262b]">
                    <p className="text-xs font-medium text-[#71717a] mb-1">Missing Skills</p>
                    <div className="flex flex-wrap gap-1">
                      {match.missing_skills.map((s) => (
                        <Badge key={s} variant="danger" className="text-xs">
                          {s}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {match.reasons.length > 0 && (
                  <div className="pt-2 border-t border-[#26262b]">
                    <p className="text-xs font-medium text-[#71717a] mb-1">Why This Match</p>
                    <ul className="text-sm text-[#a1a1aa] space-y-1 list-disc list-inside">
                      {match.reasons.map((r, i) => (
                        <li key={i}>{r}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {match.concerns.length > 0 && (
                  <div className="pt-2 border-t border-[#26262b]">
                    <div className="flex items-start gap-2 mb-1">
                      <AlertTriangle size={14} className="text-[#ef4444] mt-0.5" />
                      <p className="text-xs font-medium text-[#ef4444]">Concerns</p>
                    </div>
                    <ul className="text-sm text-[#a1a1aa] space-y-1 list-disc list-inside">
                      {match.concerns.map((c, i) => (
                        <li key={i}>{c}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader>
              <CardTitle>Application</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-[#a1a1aa] mb-4">
                Click the button below to open the original application page.
              </p>
              {opportunity.application_url ? (
                <a
                  href={opportunity.application_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#6366f1] text-white py-2.5 rounded-md font-medium text-center hover:bg-[#4f46e5] transition-colors"
                >
                  Open Application URL <ArrowUpRight size={16} className="ml-2" />
                </a>
              ) : (
                <Button variant="outline" disabled>
                  No application URL available
                </Button>
              )}
              <p className="mt-3 text-xs text-[#71717a]">
                GLaDOS will not submit applications automatically. You remain in full control.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function DetailRow({ label, value }) {
  return (
    <div className="flex items-center gap-3 py-2 border-b border-[#26262b] last:border-0">
      <span className="w-24 text-xs font-medium text-[#71717a]">{label}</span>
      <span className="text-sm text-[#ffffff]">{value}</span>
    </div>
  );
}
