import { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, ArrowLeft, Loader2, AlertTriangle, CheckCircle2, Activity, Brain, Shield, TrendingUp, TrendingDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import { motion, AnimatePresence } from "framer-motion";

interface RiskItem {
  category: string;
  risk: string;
  score: number;
  description: string;
}

interface Assessment {
  overallScore: number;
  riskLevel: string;
  risks: RiskItem[];
  recommendations: string[];
  insights: string;
}

const defaultHealth = {
  age: "",
  gender: "male",
  height: "",
  weight: "",
  sleepHours: "",
  exerciseDays: "",
  waterIntake: "",
  smoking: "never",
  alcohol: "none",
  stressLevel: "5",
  diet: "mixed",
  familyHistory: "",
  existingConditions: "",
};

const riskBadge = (risk: string) => {
  switch (risk) {
    case "Low": return "bg-accent/10 text-accent border-accent/20";
    case "Moderate": return "bg-warning/10 text-warning border-warning/20";
    case "High": return "bg-destructive/10 text-destructive border-destructive/20";
    case "Critical": return "bg-chart-purple/10 text-chart-purple border-chart-purple/20";
    default: return "";
  }
};

const scoreColor = (score: number) => {
  if (score >= 75) return "text-accent";
  if (score >= 50) return "text-warning";
  return "text-destructive";
};

const HealthCheck = () => {
  const [form, setForm] = useState(defaultHealth);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Assessment | null>(null);
  const [error, setError] = useState<string | null>(null);

  const update = (key: string, value: string) => setForm((p) => ({ ...p, [key]: value }));

  const analyze = async () => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const { data, error: fnError } = await supabase.functions.invoke("health-predict", {
        body: {
          healthData: {
            ...form,
            age: Number(form.age),
            height: Number(form.height),
            weight: Number(form.weight),
            sleepHours: Number(form.sleepHours),
            exerciseDays: Number(form.exerciseDays),
            waterIntake: Number(form.waterIntake),
            stressLevel: Number(form.stressLevel),
          },
        },
      });

      if (fnError) throw new Error(fnError.message);
      if (data?.error) throw new Error(data.error);
      setResult(data.assessment);
    } catch (e: any) {
      setError(e.message || "Analysis failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const isValid = form.age && form.height && form.weight && form.sleepHours && form.exerciseDays && form.waterIntake;

  const inputClass = "w-full h-10 px-3 rounded-md bg-muted border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring";
  const selectClass = inputClass;
  const labelClass = "block text-sm font-medium text-foreground mb-1.5";

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-md border-b border-border h-16 flex items-center px-4 lg:px-6">
        <Link to="/dashboard" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">Back to Dashboard</span>
        </Link>
        <div className="flex-1 flex justify-center">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-primary" />
            <span className="font-bold text-foreground">Real-Time Health Risk Check</span>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto p-4 lg:p-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Form */}
          <div>
            <h2 className="text-xl font-bold text-foreground mb-1">Enter Your Health Data</h2>
            <p className="text-sm text-muted-foreground mb-6">Our AI will analyze your data and predict potential health risks in real-time.</p>

            <div className="space-y-4">
              {/* Row 1 */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Age</label>
                  <input type="number" placeholder="e.g. 35" value={form.age} onChange={(e) => update("age", e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Gender</label>
                  <select value={form.gender} onChange={(e) => update("gender", e.target.value)} className={selectClass}>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              {/* Row 2 */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Height (cm)</label>
                  <input type="number" placeholder="e.g. 175" value={form.height} onChange={(e) => update("height", e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Weight (kg)</label>
                  <input type="number" placeholder="e.g. 70" value={form.weight} onChange={(e) => update("weight", e.target.value)} className={inputClass} />
                </div>
              </div>

              {/* Row 3 */}
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className={labelClass}>Sleep (hrs/night)</label>
                  <input type="number" placeholder="e.g. 7" value={form.sleepHours} onChange={(e) => update("sleepHours", e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Exercise (days/wk)</label>
                  <input type="number" placeholder="e.g. 3" value={form.exerciseDays} onChange={(e) => update("exerciseDays", e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Water (L/day)</label>
                  <input type="number" step="0.1" placeholder="e.g. 2.0" value={form.waterIntake} onChange={(e) => update("waterIntake", e.target.value)} className={inputClass} />
                </div>
              </div>

              {/* Row 4 */}
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className={labelClass}>Smoking</label>
                  <select value={form.smoking} onChange={(e) => update("smoking", e.target.value)} className={selectClass}>
                    <option value="never">Never</option>
                    <option value="former">Former</option>
                    <option value="occasional">Occasional</option>
                    <option value="regular">Regular</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Alcohol</label>
                  <select value={form.alcohol} onChange={(e) => update("alcohol", e.target.value)} className={selectClass}>
                    <option value="none">None</option>
                    <option value="occasional">Occasional</option>
                    <option value="moderate">Moderate</option>
                    <option value="heavy">Heavy</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Diet</label>
                  <select value={form.diet} onChange={(e) => update("diet", e.target.value)} className={selectClass}>
                    <option value="mixed">Mixed/Balanced</option>
                    <option value="vegetarian">Vegetarian</option>
                    <option value="vegan">Vegan</option>
                    <option value="high-protein">High Protein</option>
                    <option value="fast-food">Fast Food Heavy</option>
                  </select>
                </div>
              </div>

              {/* Stress */}
              <div>
                <label className={labelClass}>Stress Level: {form.stressLevel}/10</label>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={form.stressLevel}
                  onChange={(e) => update("stressLevel", e.target.value)}
                  className="w-full accent-primary"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>Low</span><span>High</span>
                </div>
              </div>

              {/* Optional */}
              <div>
                <label className={labelClass}>Family History (optional)</label>
                <input placeholder="e.g. Heart disease, Diabetes" value={form.familyHistory} onChange={(e) => update("familyHistory", e.target.value)} className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Existing Conditions (optional)</label>
                <input placeholder="e.g. Hypertension, Asthma" value={form.existingConditions} onChange={(e) => update("existingConditions", e.target.value)} className={inputClass} />
              </div>

              <Button onClick={analyze} disabled={!isValid || loading} className="w-full gradient-primary text-primary-foreground h-11">
                {loading ? (
                  <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Analyzing with AI...</>
                ) : (
                  <><Brain className="w-4 h-4 mr-2" /> Analyze Health Risks</>
                )}
              </Button>

              {error && (
                <div className="p-3 rounded-md bg-destructive/10 border border-destructive/20 text-destructive text-sm flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  {error}
                </div>
              )}
            </div>
          </div>

          {/* Results */}
          <div>
            <AnimatePresence mode="wait">
              {!result && !loading && (
                <motion.div
                  key="placeholder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-full flex items-center justify-center"
                >
                  <div className="text-center py-20">
                    <Activity className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
                    <p className="text-muted-foreground">Fill in your health data and click analyze to get your AI-powered risk assessment.</p>
                  </div>
                </motion.div>
              )}

              {loading && (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-full flex items-center justify-center"
                >
                  <div className="text-center py-20">
                    <Loader2 className="w-12 h-12 text-primary mx-auto mb-4 animate-spin" />
                    <p className="text-foreground font-medium">AI is analyzing your health data...</p>
                    <p className="text-sm text-muted-foreground mt-1">This usually takes 5-10 seconds</p>
                  </div>
                </motion.div>
              )}

              {result && (
                <motion.div
                  key="results"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-5"
                >
                  {/* Overall Score */}
                  <div className="p-6 rounded-lg bg-card border border-border shadow-card text-center">
                    <p className="text-sm text-muted-foreground mb-2">Overall Health Score</p>
                    <div className={`text-5xl font-extrabold ${scoreColor(result.overallScore)}`}>
                      {result.overallScore}
                      <span className="text-lg text-muted-foreground font-normal">/100</span>
                    </div>
                    <span className={`inline-flex mt-3 px-3 py-1 rounded-full text-sm font-medium border ${riskBadge(result.riskLevel)}`}>
                      {result.riskLevel} Risk
                    </span>
                  </div>

                  {/* Insights */}
                  <div className="p-4 rounded-lg bg-primary/5 border border-primary/10">
                    <p className="text-sm text-foreground leading-relaxed">{result.insights}</p>
                  </div>

                  {/* Risk Breakdown */}
                  <div className="p-5 rounded-lg bg-card border border-border shadow-card">
                    <h3 className="font-semibold text-card-foreground mb-4 flex items-center gap-2">
                      <Shield className="w-4 h-4 text-primary" />
                      Risk Breakdown
                    </h3>
                    <div className="space-y-3">
                      {result.risks.map((r, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-sm font-medium text-card-foreground">{r.category}</span>
                              <span className={`text-xs px-2 py-0.5 rounded-full border ${riskBadge(r.risk)}`}>{r.risk}</span>
                            </div>
                            <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${r.score}%` }}
                                transition={{ duration: 0.8, delay: i * 0.1 }}
                                className={`h-full rounded-full ${
                                  r.score < 30 ? "bg-accent" : r.score < 60 ? "bg-warning" : "bg-destructive"
                                }`}
                              />
                            </div>
                            <p className="text-xs text-muted-foreground mt-1">{r.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Recommendations */}
                  <div className="p-5 rounded-lg bg-card border border-border shadow-card">
                    <h3 className="font-semibold text-card-foreground mb-3 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-accent" />
                      Recommendations
                    </h3>
                    <ul className="space-y-2">
                      {result.recommendations.map((rec, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <span className="text-accent mt-0.5">›</span>
                          {rec}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="text-xs text-muted-foreground text-center">
                    ⚕️ This is an AI-generated assessment for educational purposes only. Consult a healthcare professional for medical advice.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HealthCheck;
