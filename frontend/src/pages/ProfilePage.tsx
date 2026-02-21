import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { User, Mail, Shield, Calendar, Settings as SettingsIcon } from 'lucide-react';

const ProfilePage: React.FC = () => {
    const { user } = useAuth();

    if (!user) return null;

    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-foreground">Account Profile</h1>
                <p className="text-muted-foreground mt-2">Manage your personal information and account security.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-1 space-y-6">
                    <div className="bg-card rounded-2xl border border-border p-8 text-center">
                        <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 border-2 border-primary/20">
                            <User className="w-12 h-12 text-primary" />
                        </div>
                        <h2 className="text-xl font-bold">{user.name}</h2>
                        <p className="text-sm text-muted-foreground capitalize">{user.role.replace('_', ' ').toLowerCase()}</p>
                    </div>

                    <div className="bg-card rounded-2xl border border-border p-6 space-y-4">
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Quick Actions</h3>
                        <button className="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium hover:bg-muted transition-colors">
                            <SettingsIcon className="w-4 h-4" />
                            Security Settings
                        </button>
                        <button className="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium hover:bg-muted transition-colors">
                            <Shield className="w-4 h-4" />
                            Permission Status
                        </button>
                    </div>
                </div>

                <div className="md:col-span-2 space-y-6">
                    <div className="bg-card rounded-2xl border border-border overflow-hidden">
                        <div className="px-6 py-4 border-b border-border bg-muted/30">
                            <h3 className="font-semibold">Personal Information</h3>
                        </div>
                        <div className="p-6 space-y-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div className="space-y-1.5">
                                    <label className="text-xs font-medium text-muted-foreground uppercase">Full Name</label>
                                    <div className="flex items-center gap-2 text-sm font-medium">
                                        <User className="w-4 h-4 text-muted-foreground" />
                                        {user.name}
                                    </div>
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-xs font-medium text-muted-foreground uppercase">Email Address</label>
                                    <div className="flex items-center gap-2 text-sm font-medium">
                                        <Mail className="w-4 h-4 text-muted-foreground" />
                                        {user.email}
                                    </div>
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-xs font-medium text-muted-foreground uppercase">Role assigned</label>
                                    <div className="flex items-center gap-2 text-sm font-medium">
                                        <Shield className="w-4 h-4 text-muted-foreground" />
                                        <span className="capitalize">{user.role.replace('_', ' ').toLowerCase()}</span>
                                    </div>
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-xs font-medium text-muted-foreground uppercase">Member Since</label>
                                    <div className="flex items-center gap-2 text-sm font-medium">
                                        <Calendar className="w-4 h-4 text-muted-foreground" />
                                        October 2023
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-card rounded-2xl border border-border overflow-hidden">
                        <div className="px-6 py-4 border-b border-border bg-muted/30">
                            <h3 className="font-semibold">Account Preferences</h3>
                        </div>
                        <div className="p-6 space-y-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium">Email Notifications</p>
                                    <p className="text-xs text-muted-foreground">Receive alerts about your fleet performance.</p>
                                </div>
                                <div className="w-10 h-5 rounded-full bg-primary relative pointer-events-none opacity-50">
                                    <div className="absolute right-1 top-1 w-3 h-3 rounded-full bg-white shadow-sm" />
                                </div>
                            </div>
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium">Weekly Reports</p>
                                    <p className="text-xs text-muted-foreground">Get a summarized PDF of fleet metrics.</p>
                                </div>
                                <div className="w-10 h-5 rounded-full bg-muted relative pointer-events-none opacity-50">
                                    <div className="absolute left-1 top-1 w-3 h-3 rounded-full bg-white shadow-sm" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;
