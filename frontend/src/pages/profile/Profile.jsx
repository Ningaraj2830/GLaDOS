import { useState, useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import {
  Plus,
  Trash2,
  Edit3,
  Save,
  X,
  Briefcase,
  GraduationCap,
  Trophy,
  Award,
  Code,
  Settings as SettingsIcon,
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent, Badge, Button } from '@/components/ui';
import { EmptyState } from '@/components/ui/EmptyState';
import {
  profileApi,
  educationApi,
  skillApi,
  projectApi,
  experienceApi,
  achievementApi,
  certificationApi,
  preferenceApi,
} from '@/services/api';

const ENTITY_CONFIG = {
  education: {
    label: 'Education',
    icon: GraduationCap,
    listApi: (id) => educationApi.listByProfile(id),
    createApi: (id, d) => educationApi.create(id, d),
    updateApi: (id, d) => educationApi.update(id, d),
    deleteApi: educationApi.delete,
    fields: [
      { key: 'institution', label: 'Institution', type: 'text' },
      { key: 'degree', label: 'Degree', type: 'text' },
      { key: 'branch', label: 'Branch/Field', type: 'text' },
      { key: 'graduation_year', label: 'Graduation Year', type: 'number' },
      { key: 'cgpa', label: 'CGPA', type: 'text' },
    ],
  },
  skills: {
    label: 'Skills',
    icon: Code,
    listApi: (id) => skillApi.listByProfile(id),
    createApi: (id, d) => skillApi.create(id, d),
    updateApi: (id, d) => skillApi.update(id, d),
    deleteApi: skillApi.delete,
    fields: [
      { key: 'name', label: 'Skill Name', type: 'text' },
      { key: 'category', label: 'Category', type: 'text' },
      { key: 'proficiency_level', label: 'Proficiency', type: 'text' },
      { key: 'years_of_experience', label: 'Years of Experience', type: 'number' },
    ],
  },
  projects: {
    label: 'Projects',
    icon: Briefcase,
    listApi: (id) => projectApi.listByProfile(id),
    createApi: (id, d) => projectApi.create(id, d),
    updateApi: (id, d) => projectApi.update(id, d),
    deleteApi: projectApi.delete,
    fields: [
      { key: 'title', label: 'Project Title', type: 'text' },
      { key: 'description', label: 'Description', type: 'textarea' },
      { key: 'technologies', label: 'Technologies', type: 'text' },
      { key: 'url', label: 'URL', type: 'url' },
      { key: 'github_url', label: 'GitHub URL', type: 'url' },
    ],
  },
  experiences: {
    label: 'Experience',
    icon: Briefcase,
    listApi: (id) => experienceApi.listByProfile(id),
    createApi: (id, d) => experienceApi.create(id, d),
    updateApi: (id, d) => experienceApi.update(id, d),
    deleteApi: experienceApi.delete,
    fields: [
      { key: 'company', label: 'Company', type: 'text' },
      { key: 'role', label: 'Role', type: 'text' },
      { key: 'location', label: 'Location', type: 'text' },
      { key: 'start_date', label: 'Start Date', type: 'text' },
      { key: 'end_date', label: 'End Date', type: 'text' },
      { key: 'description', label: 'Description', type: 'textarea' },
    ],
  },
  achievements: {
    label: 'Achievements',
    icon: Trophy,
    listApi: (id) => achievementApi.listByProfile(id),
    createApi: (id, d) => achievementApi.create(id, d),
    updateApi: (id, d) => achievementApi.update(id, d),
    deleteApi: achievementApi.delete,
    fields: [
      { key: 'title', label: 'Title', type: 'text' },
      { key: 'description', label: 'Description', type: 'textarea' },
      { key: 'category', label: 'Category', type: 'text' },
      { key: 'date', label: 'Date', type: 'text' },
      { key: 'url', label: 'URL', type: 'url' },
    ],
  },
  certifications: {
    label: 'Certifications',
    icon: Award,
    listApi: (id) => certificationApi.listByProfile(id),
    createApi: (id, d) => certificationApi.create(id, d),
    updateApi: (id, d) => certificationApi.update(id, d),
    deleteApi: certificationApi.delete,
    fields: [
      { key: 'name', label: 'Certification Name', type: 'text' },
      { key: 'issuer', label: 'Issuer', type: 'text' },
      { key: 'issue_date', label: 'Issue Date', type: 'text' },
      { key: 'expiry_date', label: 'Expiry Date', type: 'text' },
      { key: 'credential_id', label: 'Credential ID', type: 'text' },
      { key: 'credential_url', label: 'Credential URL', type: 'url' },
    ],
  },
};

export default function Profile() {
  const { id } = useParams();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeSection, setActiveSection] = useState('profile');
  const [editing, setEditing] = useState({});

  const loadProfile = useCallback(async () => {
    try {
      setLoading(true);
      const res = await profileApi.get(id);
      setProfile(res.data);
      setError(null);
    } catch (err) {
      setError(err.message || 'Failed to load profile');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  if (!profile && !loading) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-[#ffffff]">Profile Not Found</h1>
        <p className="text-[#a1a1aa]">The requested profile does not exist.</p>
        <Button variant="outline" onClick={() => window.history.back()}>
          Go Back
        </Button>
      </div>
    );
  }

  if (loading) {
    return <div className="h-screen flex items-center justify-center">Loading...</div>;
  }

  const handleCreateRecord = async (section) => {
    const config = ENTITY_CONFIG[section];
    const data = {};
    config.fields.forEach((f) => {
      data[f.key] = newRecord[f.key] || '';
    });
    try {
      await config.createApi(id, data);
      setNewRecord({});
      setEditing({ ...editing, [section]: false });
      loadProfile();
    } catch (err) {
      setError(err.message || 'Failed to create record');
    }
  };

  const handleUpdateRecord = async (section, recordId) => {
    const config = ENTITY_CONFIG[section];
    const data = {};
    config.fields.forEach((f) => {
      data[f.key] = editing[`${section}_${recordId}_${f.key}`] || '';
    });
    try {
      await config.updateApi(recordId, data);
      setEditing({ ...editing, [section]: false });
      loadProfile();
    } catch (err) {
      setError(err.message || 'Failed to update record');
    }
  };

  const handleDeleteRecord = async (section, recordId) => {
    if (!window.confirm('Are you sure you want to delete this record?')) return;
    try {
      const config = ENTITY_CONFIG[section];
      await config.deleteApi(recordId);
      loadProfile();
    } catch (err) {
      setError(err.message || 'Failed to delete record');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#ffffff]">{profile.full_name || 'Untitled Profile'}</h1>
          <p className="text-[#a1a1aa]">{profile.email || ''}</p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => window.history.back()}
            disabled={loading}
          >
            Back to Dashboard
          </Button>
        </div>
      </div>

      {error && (
        <div className="p-3 rounded-md bg-[#7f1d1d]/10 border border-[#ef4444]/30 text-[#ef4444] text-sm">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Personal Info Card */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
            <Button variant="outline" size="sm" onClick={() => setEditing({ ...editing, 'profile': true })}>
              Edit
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <p className="text-xs font-medium text-[#71717a] uppercase">Full Name</p>
                <p className="text-[#ffffff]">{profile.full_name || '—'}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-medium text-[#71717a] uppercase">Email</p>
                <p className="text-[#ffffff]">{profile.email || '—'}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-medium text-[#71717a] uppercase">Phone</p>
                <p className="text-[#ffffff]">{profile.phone || '—'}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-medium text-[#71717a] uppercase">Location</p>
                <p className="text-[#ffffff]">{profile.location || '—'}</p>
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-medium text-[#71717a] uppercase">LinkedIn</p>
              <p className="text-[#a1a1aa]">{profile.linkedin || '—'}</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-medium text-[#71717a] uppercase">GitHub</p>
              <p className="text-[#a1a1aa]">{profile.github || '—'}</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-medium text-[#71717a] uppercase">Portfolio</p>
              <p className="text-[#a1a1aa]">{profile.portfolio || '—'}</p>
            </div>
            {profile.summary && (
              <div className="space-y-1 pt-4 border-t border-[#26262b]">
                <p className="text-xs font-medium text-[#71717a] uppercase">Summary</p>
                <p className="text-[#ffffff]">{profile.summary}</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Entities List */}
        {Object.entries(ENTITY_CONFIG).map(([key, config]) => {
          const records = profile[key] || [];
          const Icon = config.icon;
          return (
            <Card key={key} className="lg:col-span-1">
              <CardHeader className="mb-3">
                <div className="flex items-center gap-2">
                  <Icon size={18} className="text-[#6366f1]" />
                  <CardTitle className="text-base">{config.label}</CardTitle>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setEditing({ ...editing, [key]: true })}
                >
                  Add {config.label.slice(0, -1)}
                </Button>
              </CardHeader>
              <CardContent>
                {editing[key] ? (
                  <EntityForm
                    config={config}
                    profileId={id}
                    onSave={async (data) => {
                      await config.createApi(id, data);
                      setEditing({ ...editing, [key]: false });
                      loadProfile();
                    }}
                    onCancel={() => setEditing({ ...editing, [key]: false })}
                  />
                ) : records.length === 0 ? (
                  <EmptyState
                    type="empty"
                    title={`No ${config.label.toLowerCase()} yet`}
                    description={`Add your first ${config.label.toLowerCase()} to get started.`}
                    actionLabel={`Add ${config.label.slice(0, -1)}`}
                    onAction={() => setEditing({ ...editing, [key]: true })}
                  />
                ) : (
                  <div className="space-y-3">
                    {records.map((record) => (
                      <div
                        key={record.id}
                        className="flex items-start justify-between gap-3 p-3 rounded-lg border border-[#26262b] hover:bg-[#1e1e22] transition-colors group"
                      >
                        <div className="flex-1">
                          <h4 className="font-medium text-[#ffffff]">
                            {record[config.fields[0].key] || record.name || record.title}
                          </h4>
                          <p className="text-xs text-[#71717a] mt-1">
                            {config.fields
                              .slice(1, 3)
                              .map((f) => record[f.key])
                              .filter(Boolean)
                              .join(' • ')}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              setEditing({
                                ...editing,
                                [`${key}_edit_${record.id}`]: true,
                              });
                            }}
                          >
                            <Edit3 size={14} />
                          </Button>
                          <Button
                            variant="danger"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteRecord(key, record.id);
                            }}
                          >
                            <Trash2 size={14} />
                          </Button>
                        </div>
                      </div>
                    ))}
                    {Object.keys(editing).some((ek) =>
                      ek.startsWith(`${key}_edit_`)
                    ) && (
                      <div className="mt-4">
                        {Object.entries(editing)
                          .filter(
                            ([ek]) =>
                              ek.startsWith(`${key}_edit_`) && editing[ek]
                          )
                          .map(([ek]) => {
                            const recordId = ek.replace(`${key}_edit_`, '');
                            const record = records.find((r) => r.id === recordId);
                            return (
                              <EntityForm
                                key={recordId}
                                config={config}
                                profileId={id}
                                initialValues={record}
                                onSave={async (data) => {
                                  await config.updateApi(recordId, data);
                                  setEditing({ ...editing, [ek]: false });
                                  loadProfile();
                                }}
                                onCancel={() =>
                                  setEditing({ ...editing, [ek]: false })
                                }
                              />
                            );
                          })}
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

function EntityForm({ config, profileId, initialValues = {}, onSave, onCancel }) {
  const [values, setValues] = useState(
    config.fields.reduce((acc, f) => ({ ...acc, [f.key]: initialValues[f.key] || '' }), {})
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = {};
    config.fields.forEach((f) => {
      data[f.key] = values[f.key] || undefined;
    });
    onSave(data);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3 mt-4 p-4 rounded-lg border border-[#6366f1]/30 bg-[#6366f1]/5">
      {config.fields.map((f) => (
        <div key={f.key} className="space-y-1">
          <label className="text-xs font-medium text-[#a1a1aa]">{f.label}</label>
          {f.type === 'textarea' ? (
            <textarea
              name={f.key}
              rows={2}
              value={values[f.key]}
              onChange={handleChange}
              className="w-full px-2 py-1.5 bg-[#0a0a0b] border border-[#26262b] rounded-md text-[#ffffff] text-xs focus:border-[#6366f1] focus:outline-none"
            />
          ) : (
            <input
              name={f.key}
              type={f.type}
              value={values[f.key]}
              onChange={handleChange}
              className="w-full px-2 py-1.5 bg-[#0a0a0b] border border-[#26262b] rounded-md text-[#ffffff] text-xs focus:border-[#6366f1] focus:outline-none"
            />
          )}
        </div>
      ))}
      <div className="flex gap-2 mt-3">
        <button
          type="submit"
          className="flex-1 bg-[#6366f1] text-white px-3 py-1.5 rounded-md text-xs font-medium hover:bg-[#4f46e5] transition-colors"
        >
          <Save size={14} className="mr-1" /> Save
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 bg-[#1e1e22] text-[#a1a1aa] px-3 py-1.5 rounded-md text-xs font-medium hover:bg-[#26262b] hover:text-[#ffffff] transition-colors"
        >
          <X size={14} className="mr-1" /> Cancel
        </button>
      </div>
    </form>
  );
}
