import { Link } from "react-router-dom";
import { Activity, Shield, Brain, BarChart3, Heart, ArrowRight, CheckCircle2, Zap, Users, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const features = [
  { icon: Brain, title: "AI Risk Prediction", desc: "Advanced machine learning models analyze your lifestyle data to predict potential health risks before they become serious." },
  { icon: Activity, title: "Real-time Monitoring", desc: "Track diet, activity, and sleep patterns continuously with intelligent alerts when anomalies are detected." },
  { icon: Shield, title: "Data Privacy", desc: "End-to-end encryption and HIPAA-compliant infrastructure ensure your sensitive health data stays protected." },
  { icon: BarChart3, title: "Risk Dashboard", desc: "Comprehensive visualization of your health metrics with trend analysis and predictive scoring." },
  { icon: Heart, title: "Health Recommendations", desc: "Personalized, AI-driven preventive health recommendations based on your unique risk profile." },
  { icon: TrendingUp, title: "Trend Analysis", desc: "Track how your health indicators change over time with detailed historical analysis and forecasting." },
];

const stats = [
  { value: "98.5%", label: "Prediction Accuracy" },
  { value: "50K+", label: "Users Monitored" },
  { value: "200+", label: "Health Indicators" },
  { value: "24/7", label: "Real-time Analysis" },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto flex items-center justify-between h-16 px-4">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
              <Heart className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg text-foreground">HealthPredict</span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Features</a>
            <a href="#how-it-works" className="text-sm text-muted-foreground hover:text-foreground transition-colors">How It Works</a>
            <a href="#stats" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Results</a>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/dashboard">
              <Button variant="ghost" size="sm">Log In</Button>
            </Link>
            <Link to="/dashboard">
              <Button size="sm" className="gradient-primary text-primary-foreground">Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 gradient-hero">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            animate="visible"
            className="max-w-3xl mx-auto text-center"
          >
            <motion.div custom={0} variants={fadeUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Zap className="w-3.5 h-3.5" />
              AI-Powered Healthcare Innovation
            </motion.div>
            <motion.h1 custom={1} variants={fadeUp} className="text-4xl md:text-6xl font-extrabold text-foreground leading-tight mb-6">
              Predict Health Risks{" "}
              <span className="text-primary">Before They Happen</span>
            </motion.h1>
            <motion.p custom={2} variants={fadeUp} className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              Our AI analyzes your lifestyle data — diet, activity, and sleep patterns — to identify potential health risks early, giving you actionable insights for a healthier life.
            </motion.p>
            <motion.div custom={3} variants={fadeUp} className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/dashboard">
                <Button size="lg" className="gradient-primary text-primary-foreground px-8">
                  Open Dashboard <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="border-border text-foreground">
                Learn More
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section id="stats" className="py-16 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-extrabold text-primary mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Comprehensive Health Intelligence</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">Everything you need to understand, predict, and prevent health risks.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="p-6 rounded-lg bg-card border border-border shadow-card hover:shadow-card-hover transition-shadow"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <f.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">How It Works</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">Three simple steps to proactive health management.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { step: "01", title: "Input Your Data", desc: "Connect wearables or manually log your diet, activity, and sleep patterns." },
              { step: "02", title: "AI Analysis", desc: "Our models process 200+ health indicators to identify risk patterns." },
              { step: "03", title: "Get Insights", desc: "Receive a personalized risk dashboard with preventive recommendations." },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="text-center"
              >
                <div className="text-5xl font-extrabold text-primary/20 mb-3">{item.step}</div>
                <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center p-10 rounded-xl gradient-primary">
            <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-4">Take Control of Your Health Today</h2>
            <p className="text-primary-foreground/80 mb-8">Start predicting and preventing health risks with AI-powered insights.</p>
            <Link to="/dashboard">
              <Button size="lg" variant="secondary" className="bg-background text-foreground hover:bg-background/90">
                Get Started Free <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 border-t border-border">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Heart className="w-4 h-4 text-primary" />
            <span className="font-semibold text-foreground">HealthPredict</span>
          </div>
          <p className="text-sm text-muted-foreground">© 2026 HealthPredict. AI-Based Early Disease Risk Predictor — PS-07</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
