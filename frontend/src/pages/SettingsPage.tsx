import React, { useState } from 'react';
import { Bell, Shield, Eye, Globe, Save } from 'lucide-react';
import { toast } from 'sonner';
import { useTheme } from '@/context/ThemeContext';

const SettingsPage: React.FC = () => {
    const { theme, setTheme } = useTheme();
    const [loading, setLoading] = useState(false);
    const [settings, setSettings] = useState({
        notifications: true,
    });

    const handleSave = () => {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            toast.success('Settings updated successfully', {
                description: 'Your fleet configuration has been synced with the server.',
            });
        }, 1000);
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-foreground">Settings</h1>
                    <p className="text-muted-foreground mt-2">Manage your account preferences and system configuration.</p>
                </div>
                <button
                    onClick={handleSave}
                    disabled={loading}
                    className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-premium text-primary-foreground font-semibold hover:opacity-90 transition-all disabled:opacity-50 shadow-lg shadow-primary/20"
                >
                    <Save className="w-4 h-4" />
                    {loading ? 'Saving...' : 'Save Changes'}
                </button>
            </div>

            <div className="grid grid-cols-1 gap-6">
                {/* Notifications Section */}
                <div className="p-6 rounded-2xl border border-border bg-card">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                            <Bell className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold">Email Notifications</h3>
                            <p className="text-sm text-muted-foreground">Receive real-time alerts about fleet activity.</p>
                        </div>
                    </div>
                    <div className="flex items-center justify-between p-4 rounded-xl bg-muted/30">
                        <span className="text-sm font-medium">Enable system alerts</span>
                        <button
                            onClick={() => setSettings({ ...settings, notifications: !settings.notifications })}
                            className={`w-12 h-6 rounded-full transition-colors relative ${settings.notifications ? 'bg-primary' : 'bg-muted'}`}
                        >
                            <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${settings.notifications ? 'right-1' : 'left-1'}`} />
                        </button>
                    </div>
                </div>

                {/* Appearance Section */}
                <div className="p-6 rounded-2xl border border-border bg-card">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                            <Eye className="w-5 h-5 text-accent" />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold">Interface Appearance</h3>
                            <p className="text-sm text-muted-foreground">Choose your preferred visual style.</p>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <button
                            onClick={() => setTheme("light")}
                            className={`p-4 rounded-xl border transition-all text-left ${theme === "light" ? 'border-primary ring-1 ring-primary bg-primary/5' : 'border-border'}`}
                        >
                            <div className="w-full h-20 bg-white border border-border rounded mb-3" />
                            <p className="text-sm font-bold text-foreground">Light Mode</p>
                        </button>
                        <button
                            onClick={() => setTheme("dark")}
                            className={`p-4 rounded-xl border transition-all text-left ${theme === "dark" ? 'border-primary ring-1 ring-primary bg-primary/5' : 'border-border'}`}
                        >
                            <div className="w-full h-20 bg-slate-900 border border-slate-800 rounded mb-3" />
                            <p className="text-sm font-bold text-foreground">Dark Mode</p>
                        </button>
                    </div>
                </div>

                {/* Localization Section */}
                <div className="p-6 rounded-2xl border border-border bg-card">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                            <Globe className="w-5 h-5 text-emerald-500" />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold">Language & Region</h3>
                            <p className="text-sm text-muted-foreground">Locked to English (US) for system consistency.</p>
                        </div>
                    </div>
                    <div className="w-full p-3 rounded-xl border border-border bg-muted/20 text-sm font-medium text-foreground">
                        English (US)
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SettingsPage;
