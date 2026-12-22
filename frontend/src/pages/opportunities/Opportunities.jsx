import { useState, useEffect, useCallback } from 'react';
import { Search, Filter, Clock, Link } from 'lucide-react';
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

const CATEGORIES = [
  'internship',
  'full-time',
  'part-time',
  'scholarship',
  'fellowship',
  'hackathon',
  'research',
  'competition',
  'course',
  'certification',
];

const REMOTE_TYPES = ['remote', 'hybrid', 'onsite'];

export default function Opportunities() {
  const [opportunities, setOpportunities] = useState([]);
  const [total, setTotal] = useState(0);
  const [skip, setSkip] = useState(0);
  const [limit] = useState(20);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState('');
  const [location, setLocation] = useState('');
  const [remoteType, setRemoteType] = useState('');
  const [isActive, setIsActive] = useState('');
  const [sortBy, setSortBy] = useState('created_at');
  const [sortOrder, setSortOrder] = useState('desc');

  const loadOpportunities = useCallback(async () => {
    try {
      setLoading(true);
      const res = await opportunityApi.list({
        q: searchQuery || undefined,
        category: category || undefined,
        location: location || undefined,
        remote_type: remoteType || undefined,
        is_active: isActive === '' ? undefined : isActive === 'true',
        skip,
        limit,
        sort_by: sortBy,
        sort_order: sortOrder,
      });
      setOpportunities(res.data.items);
      setTotal(res.data.total);
      setError(null);
    } catch (err) {
      setError(err.message || 'Failed to load opportunities');
    } finally {
      setLoading(false);
    }
  }, [searchQuery, category, location, remoteType, isActive, skip, limit, sortBy, sortOrder]);

  useEffect(() => {
    loadOpportunities();
  }, [loadOpportunities]);

  const handlePageChange = (delta) => {
    const newSkip = skip + delta;
    if (newSkip < 0 || newSkip >= total) return;
    setSkip(newSkip);
  };

  const getCategoryBadge = (cat) => {
    const colors = {
      internship: 'info',
      'full-time': 'success',
      'part-time': 'warning',
      scholarship: 'danger',
      fellowship: 'info',
      hackathon: 'success',
      research: 'info',
      competition: 'warning',
      course: 'info',
      certification: 'info',
    };
    return <Badge variant={colors[cat] || 'default'}>{cat}</Badge>;
  };

  const getRemoteBadge = (type) => {
    const colors = {
      remote: 'success',
      hybrid: 'warning',
      onsite: 'default',
    };
    return <Badge variant={colors[type] || 'default'}>{type}</Badge>;
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-[#ffffff]">Opportunities</h1>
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
          <h1 className="text-2xl font-bold text-[#ffffff]">Opportunities</h1>
          <p className="text-[#a1a1aa]">
            Browse and filter {total} opportunity{total !== 1 ? 's' : ''}
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => window.open('https://glados.local/discover', '_blank')}
        >
          <Link size={16} className="mr-2" /> Discover New
        </Button>
      </div>

      {error && (
        <div className="p-3 rounded-md bg-[#7f1d1d]/10 border border-[#ef4444]/30 text-[#ef4444] text-sm">
          {error}
        </div>
      )}

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
            <div className="space-y-2">
              <label className="text-xs font-medium text-[#71717a]">Search</label>
              <div className="relative">
                <Search size={16} className="absolute left-2 top-2 text-[#71717a]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && loadOpportunities()}
                  placeholder="Title, organization, skills..."
                  className="w-full pl-8 pr-3 py-2 bg-[#17171a] border border-[#26262b] rounded-md text-sm text-[#ffffff] focus:border-[#6366f1] focus:outline-none"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-medium text-[#71717a]">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 bg-[#17171a] border border-[#26262b] rounded-md text-sm text-[#ffffff] focus:border-[#6366f1] focus:outline-none"
              >
                <option value="">All</option>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-medium text-[#71717a]">Location</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="City, Country"
                className="w-full px-3 py-2 bg-[#17171a] border border-[#26262b] rounded-md text-sm text-[#ffffff] focus:border-[#6366f1] focus:outline-none"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-medium text-[#71717a]">Remote Type</label>
              <select
                value={remoteType}
                onChange={(e) => setRemoteType(e.target.value)}
                className="w-full px-3 py-2 bg-[#17171a] border border-[#26262b] rounded-md text-sm text-[#ffffff] focus:border-[#6366f1] focus:outline-none"
              >
                <option value="">All</option>
                {REMOTE_TYPES.map((rt) => (
                  <option key={rt} value={rt}>
                    {rt}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-medium text-[#71717a]">Status</label>
              <select
                value={isActive}
                onChange={(e) => setIsActive(e.target.value)}
                className="w-full px-3 py-2 bg-[#17171a] border border-[#26262b] rounded-md text-sm text-[#ffffff] focus:border-[#6366f1] focus:outline-none"
              >
                <option value="">All</option>
                <option value="true">Active</option>
                <option value="false">Expired</option>
              </select>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sort size={16} className="text-[#71717a]" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-2 py-1 bg-[#17171a] border border-[#26262b] rounded-md text-sm text-[#ffffff]"
              >
                <option value="created_at">Newest</option>
                <option value="application_deadline">Deadline</option>
                <option value="title">Title (A-Z)</option>
                <option value="organization">Organization</option>
              </select>
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                className="ml-2 px-2 py-1 bg-[#17171a] border border-[#26262b] rounded-md text-sm text-[#ffffff]"
              >
                <option value="desc">Desc</option>
                <option value="asc">Asc</option>
              </select>
            </div>
            <div className="text-xs text-[#71717a]">
              Showing {skip + 1}-{Math.min(skip + limit, total)} of {total}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Opportunities List */}
      {opportunities.length === 0 ? (
        <EmptyState
          type="notFound"
          title="No opportunities found"
          description="Try adjusting your search or filters."
          actionLabel="Clear Filters"
          onAction={() => {
            setSearchQuery('');
            setCategory('');
            setLocation('');
            setRemoteType('');
            setIsActive('');
            setSkip(0);
          }}
        />
      ) : (
        <div className="space-y-3">
          {opportunities.map((opp) => (
            <Card
              key={opp.id}
              className="hover:border-[#6366f1]/50 transition-colors cursor-pointer group"
              onClick={() => window.location.assign(`/opportunities/${opp.id}`)}
            >
              <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-[#ffffff] group-hover:text-[#6366f1]">
                      {opp.title}
                    </h3>
                    {opp.is_active && (
                      <Badge variant="success" size="sm">
                        Active
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-[#a1a1aa]">{opp.organization}</p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {getCategoryBadge(opp.category)}
                    {getRemoteBadge(opp.remote_type)}
                    <Badge variant="default" size="sm">
                      {opp.location || 'Remote'}
                    </Badge>
                  </div>
                </div>
                <div className="flex flex-col lg:flex-row items-end lg:items-center gap-3">
                  <div className="text-right lg:text-left">
                    <p className="font-semibold text-[#ffffff]">
                      {opp.stipend_salary || 'Compensation not listed'}
                    </p>
                    <p className="text-xs text-[#71717a]">
                      {opp.application_deadline
                        ? `Deadline: ${new Date(opp.application_deadline).toLocaleDateString()}`
                        : 'No deadline'}
                    </p>
                  </div>
                  <Button variant="outline" size="sm" onClick={(e) => e.stopPropagation()}>
                    <Link size={14} className="mr-1" /> Apply
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Pagination */}
      {total > limit && (
        <div className="flex items-center justify-between px-2">
          <Button
            variant="outline"
            size="sm"
            disabled={skip === 0}
            onClick={() => handlePageChange(-limit)}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            disabled={skip + limit >= total}
            onClick={() => handlePageChange(limit)}
          >
            Next
          </Button>
        </div>
      )}
    </div>
  );
}
