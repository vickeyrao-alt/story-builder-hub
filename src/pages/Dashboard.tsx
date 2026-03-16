import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Heart, Activity, Brain, BarChart3, Shield, Settings, Bell, Search,
  TrendingUp, TrendingDown, Users, AlertTriangle, ChevronRight,
  Moon, Utensils, Footprints, Droplets, Flame, Clock, Menu, X, LogOut, Home
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, RadialBarChart, RadialBar,
} from "recharts";

const riskTrendData = [
  { month: "Jan", cardiovascular: 12, diabetes: 8, respiratory: 5 },
  { month: "Feb", cardiovascular: 15, diabetes: 9, respiratory: 6 },
  { month: "Mar", cardiovascular: 11, diabetes: 12, respiratory: 4 },
  { month: "Apr", cardiovascular: 18, diabetes: 10, respiratory: 7 },
  { month: "May", cardiovascular: 14, diabetes: 11, respiratory: 5 },
  { month: "Jun", cardiovascular: 10, diabetes: 7, respiratory: 3 },
  { month: "Jul", cardiovascular: 8, diabetes: 6, respiratory: 4 },
];

const activityData = [
  { day: "Mon", steps: 8200, calories: 2100, sleep: 7.5 },
  { day: "Tue", steps: 6500, calories: 1800, sleep: 6.2 },
  { day: "Wed", steps: 10300, calories: 2400, sleep: 8.0 },
  { day: "Thu", steps: 7100, calories: 1950, sleep: 7.1 },
  { day: "Fri", steps: 9400, calories: 2300, sleep: 7.8 },
  { day: "Sat", steps: 11200, calories: 2600, sleep: 8.5 },
  { day: "Sun", steps: 5800, calories: 1700, sleep: 9.0 },
];

const riskDistribution = [
  { name: "Low", value: 45, color: "hsl(160, 84%, 39%)" },
  { name: "Moderate", value: 30, color: "hsl(25, 95%, 53%)" },
  { name: "High", value: 15, color: "hsl(0, 84%, 60%)" },
  { name: "Critical", value: 10, color: "hsl(262, 83%, 58%)" },
];

const healthScore = [{ name: "Score", value: 78, fill: "hsl(217, 91%, 60%)" }];

const patients = [
  { id: "P-001", name: "Sarah Johnson", age: 45, risk: "Low", score: 23, condition: "Healthy", trend: "down" },
  { id: "P-002", name: "Michael Chen", age: 62, risk: "High", score: 78, condition: "Pre-diabetic", trend: "up" },
  { id: "P-003", name: "Emily Davis", age: 38, risk: "Moderate", score: 45, condition: "Elevated BP", trend: "stable" },
  { id: "P-004", name: "James Wilson", age: 55, risk: "Critical", score: 91, condition: "Cardiac Risk", trend: "up" },
  { id: "P-005", name: "Anna Martinez", age: 29, risk: "Low", score: 15, condition: "Healthy", trend: "down" },
  { id: "P-006", name: "Robert Taylor", age: 71, risk: "High", score: 82, condition: "Respiratory", trend: "up" },
];

const riskColor = (risk: string) => {
  switch (risk) {
    case "Low": return "bg-accent/10 text-accent border-accent/20";
    case "Moderate": return "bg-warning/10 text-warning border-warning/20";
    case "High": return "bg-destructive/10 text-destructive border-destructive/20";
    case "Critical": return "bg-chart-purple/10 text-chart-purple border-chart-purple/20";
    default: return "";
  }
};

const sidebarItems = [
  { icon: BarChart3, label: "Dashboard", active: true },
  { icon: Users, label: "Patients" },
  { icon: Activity, label: "Monitoring" },
  { icon: Brain, label: "AI Models" },
  { icon: Shield, label: "Privacy" },
  { icon: Settings, label: "Settings" },
];

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-secondary text-secondary-foreground transform transition-transform duration-200 lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex items-center justify-between h-16 px-5 border-b border-sidebar-border">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
              <Heart className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-bold text-secondary-foreground">HealthPredict</span>
          </Link>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-secondary-foreground/60 hover:text-secondary-foreground">
            <X className="w-5 h-5" />
          </button>
        </div>
        <nav className="p-3 space-y-1">
          {sidebarItems.map((item) => (
            <button
              key={item.label}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm transition-colors ${
                item.active
                  ? "bg-sidebar-accent text-sidebar-primary"
                  : "text-secondary-foreground/60 hover:bg-sidebar-accent hover:text-secondary-foreground"
              }`}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </button>
          ))}
        </nav>
        <div className="absolute bottom-0 left-0 right-0 p-3 border-t border-sidebar-border">
          <Link to="/">
            <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm text-secondary-foreground/60 hover:bg-sidebar-accent hover:text-secondary-foreground transition-colors">
              <Home className="w-4 h-4" />
              Back to Home
            </button>
          </Link>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && <div className="fixed inset-0 bg-foreground/20 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      {/* Main */}
      <main className="flex-1 lg:ml-64">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-md border-b border-border h-16 flex items-center px-4 lg:px-6 gap-4">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-muted-foreground hover:text-foreground">
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex-1 flex items-center gap-3">
            <div className="relative max-w-md flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                placeholder="Search patients, metrics..."
                className="w-full h-9 pl-9 pr-3 rounded-md bg-muted border-0 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
          </div>
          <button className="relative text-muted-foreground hover:text-foreground transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-destructive rounded-full" />
          </button>
          <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-xs font-bold text-primary-foreground">
            DR
          </div>
        </header>

        {/* Content */}
        <div className="p-4 lg:p-6 space-y-6">
          {/* Page Title */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Risk Dashboard</h1>
              <p className="text-sm text-muted-foreground">AI-Based Early Disease Risk Predictor — Overview</p>
            </div>
            <Link to="/health-check">
              <Button className="gradient-primary text-primary-foreground">
                <Brain className="w-4 h-4 mr-2" />
                Run Health Check
              </Button>
            </Link>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: "Patients Monitored", value: "1,247", change: "+12%", icon: Users, positive: true },
              { label: "Avg Risk Score", value: "34.2", change: "-8%", icon: Activity, positive: true },
              { label: "High Risk Alerts", value: "23", change: "+3", icon: AlertTriangle, positive: false },
              { label: "Predictions Today", value: "892", change: "+156", icon: Brain, positive: true },
            ].map((kpi) => (
              <div key={kpi.label} className="p-5 rounded-lg bg-card border border-border shadow-card">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm text-muted-foreground">{kpi.label}</span>
                  <kpi.icon className="w-4 h-4 text-muted-foreground" />
                </div>
                <div className="text-2xl font-bold text-card-foreground">{kpi.value}</div>
                <div className={`text-xs mt-1 flex items-center gap-1 ${kpi.positive ? "text-accent" : "text-destructive"}`}>
                  {kpi.positive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  {kpi.change} from last month
                </div>
              </div>
            ))}
          </div>

          {/* Charts Row */}
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Risk Trends */}
            <div className="lg:col-span-2 p-5 rounded-lg bg-card border border-border shadow-card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-card-foreground">Risk Trend Analysis</h3>
                <div className="flex gap-3 text-xs">
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-primary" />Cardiovascular</span>
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-accent" />Diabetes</span>
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-warning" />Respiratory</span>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={260}>
                <AreaChart data={riskTrendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 20%, 91%)" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(215, 16%, 47%)" />
                  <YAxis tick={{ fontSize: 12 }} stroke="hsl(215, 16%, 47%)" />
                  <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid hsl(214, 20%, 91%)", fontSize: 12 }} />
                  <Area type="monotone" dataKey="cardiovascular" stroke="hsl(217, 91%, 60%)" fill="hsl(217, 91%, 60%)" fillOpacity={0.1} strokeWidth={2} />
                  <Area type="monotone" dataKey="diabetes" stroke="hsl(160, 84%, 39%)" fill="hsl(160, 84%, 39%)" fillOpacity={0.1} strokeWidth={2} />
                  <Area type="monotone" dataKey="respiratory" stroke="hsl(25, 95%, 53%)" fill="hsl(25, 95%, 53%)" fillOpacity={0.1} strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Risk Distribution */}
            <div className="p-5 rounded-lg bg-card border border-border shadow-card">
              <h3 className="font-semibold text-card-foreground mb-4">Risk Distribution</h3>
              <ResponsiveContainer width="100%" height={180}>
                <PieChart>
                  <Pie data={riskDistribution} cx="50%" cy="50%" innerRadius={50} outerRadius={75} paddingAngle={4} dataKey="value">
                    {riskDistribution.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: 8, fontSize: 12 }} />
                </PieChart>
              </ResponsiveContainer>
              <div className="grid grid-cols-2 gap-2 mt-2">
                {riskDistribution.map((item) => (
                  <div key={item.name} className="flex items-center gap-2 text-xs">
                    <span className="w-2 h-2 rounded-full" style={{ background: item.color }} />
                    <span className="text-muted-foreground">{item.name}</span>
                    <span className="font-medium text-card-foreground ml-auto">{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Activity + Health Score */}
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Weekly Activity */}
            <div className="lg:col-span-2 p-5 rounded-lg bg-card border border-border shadow-card">
              <h3 className="font-semibold text-card-foreground mb-4">Weekly Activity Overview</h3>
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={activityData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 20%, 91%)" />
                  <XAxis dataKey="day" tick={{ fontSize: 12 }} stroke="hsl(215, 16%, 47%)" />
                  <YAxis tick={{ fontSize: 12 }} stroke="hsl(215, 16%, 47%)" />
                  <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid hsl(214, 20%, 91%)", fontSize: 12 }} />
                  <Bar dataKey="steps" fill="hsl(217, 91%, 60%)" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="calories" fill="hsl(160, 84%, 39%)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Health Score */}
            <div className="p-5 rounded-lg bg-card border border-border shadow-card flex flex-col items-center justify-center">
              <h3 className="font-semibold text-card-foreground mb-2">Overall Health Score</h3>
              <ResponsiveContainer width="100%" height={180}>
                <RadialBarChart cx="50%" cy="50%" innerRadius="60%" outerRadius="90%" data={healthScore} startAngle={180} endAngle={0}>
                  <RadialBar background dataKey="value" cornerRadius={10} />
                </RadialBarChart>
              </ResponsiveContainer>
              <div className="-mt-14 text-center">
                <span className="text-4xl font-extrabold text-primary">78</span>
                <span className="text-sm text-muted-foreground">/100</span>
                <p className="text-xs text-accent font-medium mt-1">Good Condition</p>
              </div>

              <div className="w-full mt-6 grid grid-cols-3 gap-2">
                {[
                  { icon: Moon, label: "Sleep", value: "7.5h" },
                  { icon: Footprints, label: "Steps", value: "8.4K" },
                  { icon: Droplets, label: "Water", value: "2.1L" },
                ].map((m) => (
                  <div key={m.label} className="text-center p-2 rounded-md bg-muted">
                    <m.icon className="w-3.5 h-3.5 mx-auto text-muted-foreground mb-1" />
                    <div className="text-xs font-semibold text-card-foreground">{m.value}</div>
                    <div className="text-[10px] text-muted-foreground">{m.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Patient Table */}
          <div className="p-5 rounded-lg bg-card border border-border shadow-card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-card-foreground">Patient Risk Assessment</h3>
              <Button variant="outline" size="sm" className="text-xs">View All</Button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">Patient</th>
                    <th className="text-left py-3 px-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">Age</th>
                    <th className="text-left py-3 px-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">Risk Level</th>
                    <th className="text-left py-3 px-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">Score</th>
                    <th className="text-left py-3 px-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">Condition</th>
                    <th className="text-left py-3 px-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">Trend</th>
                  </tr>
                </thead>
                <tbody>
                  {patients.map((p) => (
                    <tr key={p.id} className="border-b border-border/50 hover:bg-muted/50 transition-colors">
                      <td className="py-3 px-2">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-full bg-muted flex items-center justify-center text-xs font-medium text-muted-foreground">
                            {p.name.split(" ").map(n => n[0]).join("")}
                          </div>
                          <div>
                            <div className="font-medium text-card-foreground">{p.name}</div>
                            <div className="text-xs text-muted-foreground">{p.id}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-2 text-muted-foreground">{p.age}</td>
                      <td className="py-3 px-2">
                        <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium border ${riskColor(p.risk)}`}>
                          {p.risk}
                        </span>
                      </td>
                      <td className="py-3 px-2 font-semibold text-card-foreground">{p.score}</td>
                      <td className="py-3 px-2 text-muted-foreground">{p.condition}</td>
                      <td className="py-3 px-2">
                        {p.trend === "up" && <TrendingUp className="w-4 h-4 text-destructive" />}
                        {p.trend === "down" && <TrendingDown className="w-4 h-4 text-accent" />}
                        {p.trend === "stable" && <Activity className="w-4 h-4 text-warning" />}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
