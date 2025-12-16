import { Sidebar } from '../Sidebar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Switch } from '../ui/switch';
import { 
  Save,
  Globe,
  Mail,
  Bell,
  Palette,
  Database,
  Zap,
  Link as LinkIcon
} from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '../ui/tabs';
import type { Page } from '../../App';

interface SettingsPageProps {
  onNavigate: (page: Page) => void;
}

export function SettingsPage({ onNavigate }: SettingsPageProps) {
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar currentPage="settings" onNavigate={onNavigate} />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="sticky top-0 z-10 border-b border-border bg-[#303073] px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl text-white">Settings</h1>
              <p className="text-sm text-white/70">
                Manage platform configuration and preferences
              </p>
            </div>
            
            <Button className="bg-[#7141F8] hover:bg-[#7141F8]/90 text-white">
              <Save className="size-4 mr-2" />
              Save Changes
            </Button>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto bg-muted/30">
          <div className="p-6">
            <Tabs defaultValue="general" className="space-y-6">
              <TabsList className="bg-card border border-border/60">
                <TabsTrigger value="general">General</TabsTrigger>
                <TabsTrigger value="email">Email</TabsTrigger>
                <TabsTrigger value="notifications">Notifications</TabsTrigger>
                <TabsTrigger value="appearance">Appearance</TabsTrigger>
                <TabsTrigger value="integrations">Integrations</TabsTrigger>
                <TabsTrigger value="advanced">Advanced</TabsTrigger>
              </TabsList>

              {/* General Settings */}
              <TabsContent value="general" className="space-y-6">
                <Card className="shadow-sm border-border/60 hover:shadow-md transition-shadow duration-200">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="size-10 rounded-lg bg-chart-2/10 flex items-center justify-center text-chart-2">
                        <Globe className="size-5" />
                      </div>
                      <div>
                        <CardTitle>Platform Information</CardTitle>
                        <CardDescription>
                          Basic details about your platform
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="platform-name">Platform Name</Label>
                      <Input id="platform-name" defaultValue="Super Admin Dashboard" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="platform-url">Platform URL</Label>
                      <Input id="platform-url" type="url" defaultValue="https://admin.example.com" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="description">Description</Label>
                      <Textarea 
                        id="description" 
                        rows={3}
                        defaultValue="A comprehensive admin dashboard for managing users, credits, and platform analytics."
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="timezone">Timezone</Label>
                      <Select defaultValue="utc">
                        <SelectTrigger id="timezone">
                          <SelectValue placeholder="Select timezone" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="utc">UTC</SelectItem>
                          <SelectItem value="est">Eastern Time (EST)</SelectItem>
                          <SelectItem value="pst">Pacific Time (PST)</SelectItem>
                          <SelectItem value="gmt">Greenwich Mean Time (GMT)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="language">Language</Label>
                      <Select defaultValue="en">
                        <SelectTrigger id="language">
                          <SelectValue placeholder="Select language" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="en">English</SelectItem>
                          <SelectItem value="es">Spanish</SelectItem>
                          <SelectItem value="fr">French</SelectItem>
                          <SelectItem value="de">German</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </CardContent>
                </Card>

                <Card className="shadow-sm border-border/60 hover:shadow-md transition-shadow duration-200">
                  <CardHeader>
                    <CardTitle>Regional Settings</CardTitle>
                    <CardDescription>
                      Configure date, time, and currency formats
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="date-format">Date Format</Label>
                      <Select defaultValue="mdy">
                        <SelectTrigger id="date-format">
                          <SelectValue placeholder="Select format" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="mdy">MM/DD/YYYY</SelectItem>
                          <SelectItem value="dmy">DD/MM/YYYY</SelectItem>
                          <SelectItem value="ymd">YYYY-MM-DD</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="time-format">Time Format</Label>
                      <Select defaultValue="12h">
                        <SelectTrigger id="time-format">
                          <SelectValue placeholder="Select format" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="12h">12-hour (AM/PM)</SelectItem>
                          <SelectItem value="24h">24-hour</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="currency">Currency</Label>
                      <Select defaultValue="usd">
                        <SelectTrigger id="currency">
                          <SelectValue placeholder="Select currency" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="usd">USD ($)</SelectItem>
                          <SelectItem value="eur">EUR (€)</SelectItem>
                          <SelectItem value="gbp">GBP (£)</SelectItem>
                          <SelectItem value="jpy">JPY (¥)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Email Settings */}
              <TabsContent value="email" className="space-y-6">
                <Card className="shadow-sm border-border/60 hover:shadow-md transition-shadow duration-200">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="size-10 rounded-lg bg-chart-1/10 flex items-center justify-center text-chart-1">
                        <Mail className="size-5" />
                      </div>
                      <div>
                        <CardTitle>SMTP Configuration</CardTitle>
                        <CardDescription>
                          Configure email delivery settings
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="smtp-host">SMTP Host</Label>
                      <Input id="smtp-host" placeholder="smtp.example.com" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="smtp-port">Port</Label>
                        <Input id="smtp-port" type="number" defaultValue="587" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="smtp-encryption">Encryption</Label>
                        <Select defaultValue="tls">
                          <SelectTrigger id="smtp-encryption">
                            <SelectValue placeholder="Select" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="tls">TLS</SelectItem>
                            <SelectItem value="ssl">SSL</SelectItem>
                            <SelectItem value="none">None</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="smtp-username">Username</Label>
                      <Input id="smtp-username" type="email" placeholder="noreply@example.com" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="smtp-password">Password</Label>
                      <Input id="smtp-password" type="password" placeholder="••••••••" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="from-email">From Email Address</Label>
                      <Input id="from-email" type="email" defaultValue="noreply@example.com" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="from-name">From Name</Label>
                      <Input id="from-name" defaultValue="Super Admin Dashboard" />
                    </div>
                    <Button variant="outline">Test Email Configuration</Button>
                  </CardContent>
                </Card>

                <Card className="shadow-sm border-border/60 hover:shadow-md transition-shadow duration-200">
                  <CardHeader>
                    <CardTitle>Email Templates</CardTitle>
                    <CardDescription>
                      Customize automated email messages
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-4 rounded-lg border border-border/60 hover:border-border transition-colors">
                      <div>
                        <p className="text-foreground">Welcome Email</p>
                        <p className="text-sm text-muted-foreground">Sent to new users</p>
                      </div>
                      <Button variant="outline">Edit Template</Button>
                    </div>
                    <div className="flex items-center justify-between p-4 rounded-lg border border-border/60 hover:border-border transition-colors">
                      <div>
                        <p className="text-foreground">Password Reset</p>
                        <p className="text-sm text-muted-foreground">Password recovery email</p>
                      </div>
                      <Button variant="outline">Edit Template</Button>
                    </div>
                    <div className="flex items-center justify-between p-4 rounded-lg border border-border/60 hover:border-border transition-colors">
                      <div>
                        <p className="text-foreground">Credit Purchase</p>
                        <p className="text-sm text-muted-foreground">Credit transaction receipt</p>
                      </div>
                      <Button variant="outline">Edit Template</Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Notifications */}
              <TabsContent value="notifications" className="space-y-6">
                <Card className="shadow-sm border-border/60 hover:shadow-md transition-shadow duration-200">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="size-10 rounded-lg bg-chart-5/10 flex items-center justify-center text-chart-5">
                        <Bell className="size-5" />
                      </div>
                      <div>
                        <CardTitle>Notification Preferences</CardTitle>
                        <CardDescription>
                          Choose which events trigger notifications
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-4 rounded-lg border border-border/60 hover:border-border transition-colors">
                      <div>
                        <Label htmlFor="notify-new-users" className="cursor-pointer">
                          New User Registrations
                        </Label>
                        <p className="text-sm text-muted-foreground">
                          Get notified when new users sign up
                        </p>
                      </div>
                      <Switch id="notify-new-users" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between p-4 rounded-lg border border-border/60 hover:border-border transition-colors">
                      <div>
                        <Label htmlFor="notify-credits" className="cursor-pointer">
                          Credit Transactions
                        </Label>
                        <p className="text-sm text-muted-foreground">
                          Alerts for credit purchases and usage
                        </p>
                      </div>
                      <Switch id="notify-credits" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between p-4 rounded-lg border border-border/60 hover:border-border transition-colors">
                      <div>
                        <Label htmlFor="notify-security" className="cursor-pointer">
                          Security Alerts
                        </Label>
                        <p className="text-sm text-muted-foreground">
                          Critical security events and warnings
                        </p>
                      </div>
                      <Switch id="notify-security" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between p-4 rounded-lg border border-border/60 hover:border-border transition-colors">
                      <div>
                        <Label htmlFor="notify-reports" className="cursor-pointer">
                          Report Generation
                        </Label>
                        <p className="text-sm text-muted-foreground">
                          When scheduled reports are ready
                        </p>
                      </div>
                      <Switch id="notify-reports" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between p-4 rounded-lg border border-border/60 hover:border-border transition-colors">
                      <div>
                        <Label htmlFor="notify-system" className="cursor-pointer">
                          System Updates
                        </Label>
                        <p className="text-sm text-muted-foreground">
                          Platform maintenance and updates
                        </p>
                      </div>
                      <Switch id="notify-system" />
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Appearance */}
              <TabsContent value="appearance" className="space-y-6">
                <Card className="shadow-sm border-border/60 hover:shadow-md transition-shadow duration-200">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="size-10 rounded-lg bg-chart-4/10 flex items-center justify-center text-chart-4">
                        <Palette className="size-5" />
                      </div>
                      <div>
                        <CardTitle>Theme Customization</CardTitle>
                        <CardDescription>
                          Personalize the look and feel
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="theme-mode">Theme Mode</Label>
                      <Select defaultValue="light">
                        <SelectTrigger id="theme-mode">
                          <SelectValue placeholder="Select theme" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="light">Light Mode</SelectItem>
                          <SelectItem value="dark">Dark Mode</SelectItem>
                          <SelectItem value="auto">Auto (System)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Primary Color</Label>
                      <div className="flex gap-3">
                        <div className="size-12 rounded-lg bg-[#7141F8] border-2 border-foreground cursor-pointer" />
                        <div className="size-12 rounded-lg bg-chart-1 border border-border cursor-pointer hover:border-foreground transition-colors" />
                        <div className="size-12 rounded-lg bg-chart-2 border border-border cursor-pointer hover:border-foreground transition-colors" />
                        <div className="size-12 rounded-lg bg-chart-4 border border-border cursor-pointer hover:border-foreground transition-colors" />
                        <div className="size-12 rounded-lg bg-chart-5 border border-border cursor-pointer hover:border-foreground transition-colors" />
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-4 rounded-lg border border-border/60 hover:border-border transition-colors">
                      <div>
                        <Label htmlFor="compact-mode" className="cursor-pointer">
                          Compact Mode
                        </Label>
                        <p className="text-sm text-muted-foreground">
                          Reduce spacing for a denser layout
                        </p>
                      </div>
                      <Switch id="compact-mode" />
                    </div>
                    <div className="flex items-center justify-between p-4 rounded-lg border border-border/60 hover:border-border transition-colors">
                      <div>
                        <Label htmlFor="sidebar-collapsed" className="cursor-pointer">
                          Sidebar Collapsed by Default
                        </Label>
                        <p className="text-sm text-muted-foreground">
                          Start with a collapsed sidebar
                        </p>
                      </div>
                      <Switch id="sidebar-collapsed" />
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Integrations */}
              <TabsContent value="integrations" className="space-y-6">
                <Card className="shadow-sm border-border/60 hover:shadow-md transition-shadow duration-200">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="size-10 rounded-lg bg-chart-2/10 flex items-center justify-center text-chart-2">
                        <LinkIcon className="size-5" />
                      </div>
                      <div>
                        <CardTitle>Third-Party Integrations</CardTitle>
                        <CardDescription>
                          Connect external services and APIs
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-4 rounded-lg border border-border/60 hover:border-border transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="size-10 rounded-lg bg-chart-1/10 flex items-center justify-center text-chart-1">
                          <Zap className="size-5" />
                        </div>
                        <div>
                          <p className="text-foreground">Stripe</p>
                          <p className="text-sm text-muted-foreground">Payment processing</p>
                        </div>
                      </div>
                      <Button variant="outline">Configure</Button>
                    </div>
                    <div className="flex items-center justify-between p-4 rounded-lg border border-border/60 hover:border-border transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="size-10 rounded-lg bg-chart-2/10 flex items-center justify-center text-chart-2">
                          <Mail className="size-5" />
                        </div>
                        <div>
                          <p className="text-foreground">SendGrid</p>
                          <p className="text-sm text-muted-foreground">Email delivery service</p>
                        </div>
                      </div>
                      <Button variant="outline">Configure</Button>
                    </div>
                    <div className="flex items-center justify-between p-4 rounded-lg border border-border/60 hover:border-border transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="size-10 rounded-lg bg-chart-5/10 flex items-center justify-center text-chart-5">
                          <Database className="size-5" />
                        </div>
                        <div>
                          <p className="text-foreground">Google Analytics</p>
                          <p className="text-sm text-muted-foreground">Web analytics platform</p>
                        </div>
                      </div>
                      <Button variant="outline">Configure</Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Advanced */}
              <TabsContent value="advanced" className="space-y-6">
                <Card className="shadow-sm border-border/60 hover:shadow-md transition-shadow duration-200">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="size-10 rounded-lg bg-chart-3/10 flex items-center justify-center text-chart-3">
                        <Database className="size-5" />
                      </div>
                      <div>
                        <CardTitle>Advanced Settings</CardTitle>
                        <CardDescription>
                          Configure technical and system-level options
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-4 rounded-lg border border-border/60 hover:border-border transition-colors">
                      <div>
                        <Label htmlFor="api-access" className="cursor-pointer">
                          Enable API Access
                        </Label>
                        <p className="text-sm text-muted-foreground">
                          Allow external applications to access the API
                        </p>
                      </div>
                      <Switch id="api-access" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between p-4 rounded-lg border border-border/60 hover:border-border transition-colors">
                      <div>
                        <Label htmlFor="debug-mode" className="cursor-pointer">
                          Debug Mode
                        </Label>
                        <p className="text-sm text-muted-foreground">
                          Show detailed error messages (not recommended for production)
                        </p>
                      </div>
                      <Switch id="debug-mode" />
                    </div>
                    <div className="flex items-center justify-between p-4 rounded-lg border border-border/60 hover:border-border transition-colors">
                      <div>
                        <Label htmlFor="maintenance" className="cursor-pointer">
                          Maintenance Mode
                        </Label>
                        <p className="text-sm text-muted-foreground">
                          Temporarily disable access for updates
                        </p>
                      </div>
                      <Switch id="maintenance" />
                    </div>
                    <div className="space-y-2 pt-4">
                      <Label htmlFor="cache-duration">Cache Duration (minutes)</Label>
                      <Input id="cache-duration" type="number" defaultValue="30" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="rate-limit">API Rate Limit (requests/hour)</Label>
                      <Input id="rate-limit" type="number" defaultValue="1000" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="shadow-sm border-border/60 hover:shadow-md transition-shadow duration-200 border-destructive/50">
                  <CardHeader>
                    <CardTitle className="text-destructive">Danger Zone</CardTitle>
                    <CardDescription>
                      Irreversible actions - proceed with caution
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button variant="outline" className="w-full border-destructive/50 text-destructive hover:bg-destructive/10">
                      Clear All Cache
                    </Button>
                    <Button variant="outline" className="w-full border-destructive/50 text-destructive hover:bg-destructive/10">
                      Reset All Settings
                    </Button>
                    <Button variant="destructive" className="w-full">
                      Delete All User Data
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </div>
  );
}
