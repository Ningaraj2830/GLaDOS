import { useState, useEffect } from 'react';
import { Shield, Lock, Mail, Globe, Palette, Save } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent, Badge, Button } from '@/components/ui';

export default function Settings() {
  const [apiUrl, setApiUrl] = useState(
    import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000'
  );
  const [theme, setTheme] = useState('dark');
  const [saving, setSaving] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
    }, 800);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#ffffff]">Settings</h1>
        <p className="text-[#a1a1aa]">Configure your GLaDOS experience.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* General Settings */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>General</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium text-[#ffffff]">Application Name</h3>
                    <p className="text-sm text-[#71717a]">Display name for the application.</p>
                  </div>
                  <Badge variant="info" className="text-xs">GLaDOS</Badge>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium text-[#ffffff]">API Base URL</h3>
                    <p className="text-sm text-[#71717a]">Backend API endpoint.</p>
                  </div>
                </div>
                <input
                  type="text"
                  value={apiUrl}
                  onChange={(e) => setApiUrl(e.target.value)}
                  className="w-full px-3 py-2 bg-[#17171a] border border-[#26262b] rounded-md text-[#ffffff] placeholder-[#71717a] focus:border-[#6366f1] focus:outline-none"
                  placeholder="http://127.0.0.1:8000"
                />
                <p className="text-xs text-[#71717a]">
                  Changes take effect after restarting the frontend.
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium text-[#ffffff]">Theme</h3>
                    <p className="text-sm text-[#71717a]">Interface appearance.</p>
                  </div>
                  <select
                    value={theme}
                    onChange={(e) => setTheme(e.target.value)}
                    className="bg-[#17171a] border border-[#26262b] rounded-md text-[#ffffff] text-sm px-2 py-1"
                  >
                    <option value="dark">Dark</option>
                    <option value="light">Light</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#26262b]">
              <form onSubmit={handleSave}>
                <Button
                  type="submit"
                  variant="primary"
                  disabled={saving}
                >
                  {saving ? <Save size={16} className="mr-2 animate-spin" /> : <Save size={16} className="mr-2" />}
                  Save Settings
                </Button>
              </form>
            </div>
          </CardContent>
        </Card>

        {/* API Status */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Shield size={18} className="text-[#6366f1]" />
              <CardTitle>API Status</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-[#ffffff]">Backend Connection</h3>
                <p className="text-sm text-[#71717a]">FastAPI backend at {apiUrl}</p>
              </div>
              <Badge variant="success" className="text-xs">
                Connected
              </Badge>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Mail size={16} className="text-[#a1a1aa]" />
                <div className="flex-1">
                  <h4 className="font-medium text-[#ffffff]">Profiles API</h4>
                  <p className="text-xs text-[#71717a]">/api/v1/profiles/</p>
                </div>
                <Badge variant="success" className="text-xs">Active</Badge>
              </div>
              <div className="flex items-center gap-3">
                <Globe size={16} className="text-[#a1a1aa]" />
                <div className="flex-1">
                  <h4 className="font-medium text-[#ffffff]">Opportunities API</h4>
                  <p className="text-xs text-[#71717a]">/api/v1/opportunities/</p>
                </div>
                <Badge variant="success" className="text-xs">Active</Badge>
              </div>
              <div className="flex items-center gap-3">
                <Lock size={16} className="text-[#a1a1aa]" />
                <div className="flex-1">
                  <h4 className="font-medium text-[#ffffff]">Authentication</h4>
                  <p className="text-xs text-[#71717a]">Local-first, no auth required</p>
                </div>
                <Badge variant="info" className="text-xs">Disabled</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
