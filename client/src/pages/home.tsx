import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { 
  ChartPie, 
  Users, 
  Target, 
  BarChart3, 
  Bot, 
  DollarSign, 
  Shield, 
  CheckCircle, 
  Clock, 
  Play, 
  ArrowRight,
  MousePointer,
  ShoppingCart,
  Globe,
  Smartphone,
  Star,
  Twitter,
  Linkedin,
  Github,
  Phone,
  Mail
} from "lucide-react";

export default function Home() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    website: "",
    adSpend: "",
  });

  const contactMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      const response = await apiRequest("POST", "/api/contact", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Demo Request Submitted!",
        description: "We'll contact you within 24 hours to schedule your personalized demo.",
      });
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        company: "",
        website: "",
        adSpend: "",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to submit demo request. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.firstName || !formData.lastName || !formData.email) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }
    contactMutation.mutate(formData);
  };

  const handleInputChange = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-dark-bg text-slate-50">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-dark-bg/95 backdrop-blur-sm border-b border-slate-800" data-testid="header-navigation">
        <nav className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2" data-testid="logo-brand">
              <img src="/logo.png" alt="Profitable Pixels Logo" className="w-10 h-10" />
              <span className="text-xl font-bold text-slate-50">Profitable Pixels</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8" data-testid="nav-links">
              <a href="#features" className="text-slate-300 hover:text-primary transition-colors" data-testid="link-features">Features</a>
              <a href="#how-it-works" className="text-slate-300 hover:text-primary transition-colors" data-testid="link-how-it-works">How It Works</a>
              <a href="#benefits" className="text-slate-300 hover:text-primary transition-colors" data-testid="link-benefits">Benefits</a>
              <a href="#contact" className="text-slate-300 hover:text-primary transition-colors" data-testid="link-contact">Contact</a>
            </div>
            
            <div className="flex items-center space-x-4" data-testid="header-actions">
              <Button variant="ghost" className="text-slate-300 hover:text-primary" data-testid="button-sign-in">
                Sign In
              </Button>
              <Button className="gradient-primary px-6 py-2 font-medium hover:opacity-90 transition-all" data-testid="button-get-started">
                Get Started
              </Button>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="pt-24 pb-20 px-6" data-testid="hero-section">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center px-4 py-2 bg-dark-surface rounded-full text-sm text-accent font-medium mb-6" data-testid="badge-cost-reduction">
                <BarChart3 className="mr-2 h-4 w-4" />
                Reduce Remarketing Costs by 15%
              </div>
              
              <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6" data-testid="hero-title">
                Track Every Visitor,
                <span className="text-gradient block">
                  Maximize Conversions
                </span>
              </h1>
              
              <p className="text-xl text-slate-300 mb-8 leading-relaxed" data-testid="hero-description">
                Advanced web analytics that segments your audience, tracks visitor behavior, and optimizes your remarketing campaigns. Get detailed insights to serve better ads and reduce costs.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4" data-testid="hero-actions">
                <Button className="gradient-primary px-8 py-4 text-lg font-semibold hover:opacity-90 transition-all shadow-lg" data-testid="button-start-trial">
                  Start Free Trial
                </Button>
                <Button variant="outline" className="border-slate-600 px-8 py-4 text-lg font-semibold hover:bg-dark-surface transition-all" data-testid="button-watch-demo">
                  <Play className="mr-2 h-5 w-5" />
                  Watch Demo
                </Button>
              </div>
              
              <div className="flex items-center space-x-6 mt-8 text-sm text-slate-400" data-testid="hero-features">
                <div className="flex items-center">
                  <CheckCircle className="text-accent mr-2 h-4 w-4" />
                  No credit card required
                </div>
                <div className="flex items-center">
                  <Clock className="mr-2 h-4 w-4" />
                  5-minute setup
                </div>
              </div>
            </div>
            
            <div className="relative" data-testid="hero-image">
              <img 
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="Web analytics dashboard interface" 
                className="rounded-2xl shadow-2xl w-full" 
              />
              
              <div className="absolute -bottom-6 -left-6 bg-dark-surface rounded-lg p-4 shadow-lg border border-slate-700" data-testid="stat-cost-reduction">
                <div className="text-2xl font-bold text-accent">15%</div>
                <div className="text-sm text-slate-400">Cost Reduction</div>
              </div>
              
              <div className="absolute -top-6 -right-6 bg-dark-surface rounded-lg p-4 shadow-lg border border-slate-700" data-testid="stat-conversion-rate">
                <div className="text-2xl font-bold text-primary">+127%</div>
                <div className="text-sm text-slate-400">Conversion Rate</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-16 bg-dark-surface/50" data-testid="trust-indicators">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-12">
            <p className="text-slate-400 font-medium" data-testid="text-trust-message">Trusted by 10,000+ businesses worldwide</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-center opacity-60">
            <div className="text-center" data-testid="stat-active-users">
              <div className="text-3xl font-bold text-slate-300">10K+</div>
              <div className="text-sm text-slate-500">Active Users</div>
            </div>
            <div className="text-center" data-testid="stat-ad-spend-saved">
              <div className="text-3xl font-bold text-slate-300">$2.3M</div>
              <div className="text-sm text-slate-500">Ad Spend Saved</div>
            </div>
            <div className="text-center" data-testid="stat-uptime">
              <div className="text-3xl font-bold text-slate-300">98.2%</div>
              <div className="text-sm text-slate-500">Uptime</div>
            </div>
            <div className="text-center" data-testid="stat-rating">
              <div className="text-3xl font-bold text-slate-300">4.9/5</div>
              <div className="text-sm text-slate-500">Customer Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-6" data-testid="features-section">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6" data-testid="features-title">Powerful Analytics, Simplified</h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto" data-testid="features-description">
              Everything you need to track, analyze, and optimize your website's performance in one comprehensive platform.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-dark-surface border-slate-700 hover:border-primary/50 transition-all group" data-testid="card-audience-segmentation">
              <CardContent className="p-8">
                <div className="w-12 h-12 gradient-primary rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Users className="text-white text-xl" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Audience Segmentation</h3>
                <p className="text-slate-300 mb-4">
                  Automatically segment your visitors based on behavior, demographics, and engagement patterns for targeted remarketing.
                </p>
                <div className="flex items-center text-primary font-medium">
                  Learn more <ArrowRight className="ml-2 h-4 w-4" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-dark-surface border-slate-700 hover:border-primary/50 transition-all group" data-testid="card-conversion-tracking">
              <CardContent className="p-8">
                <div className="w-12 h-12 gradient-accent rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Target className="text-white text-xl" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Conversion Tracking</h3>
                <p className="text-slate-300 mb-4">
                  Track every conversion, micro-conversion, and user journey to identify optimization opportunities and increase ROI.
                </p>
                <div className="flex items-center text-primary font-medium">
                  Learn more <ArrowRight className="ml-2 h-4 w-4" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-dark-surface border-slate-700 hover:border-primary/50 transition-all group" data-testid="card-realtime-analytics">
              <CardContent className="p-8">
                <div className="w-12 h-12 bg-gradient-to-r from-secondary to-purple-400 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <BarChart3 className="text-white text-xl" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Real-time Analytics</h3>
                <p className="text-slate-300 mb-4">
                  Get instant insights into visitor behavior, traffic sources, and campaign performance with live data updates.
                </p>
                <div className="flex items-center text-primary font-medium">
                  Learn more <ArrowRight className="ml-2 h-4 w-4" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-dark-surface border-slate-700 hover:border-primary/50 transition-all group" data-testid="card-ai-insights">
              <CardContent className="p-8">
                <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Bot className="text-white text-xl" />
                </div>
                <h3 className="text-xl font-semibold mb-4">AI-Powered Insights</h3>
                <p className="text-slate-300 mb-4">
                  Leverage machine learning to predict visitor behavior and receive automated recommendations for optimization.
                </p>
                <div className="flex items-center text-primary font-medium">
                  Learn more <ArrowRight className="ml-2 h-4 w-4" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-dark-surface border-slate-700 hover:border-primary/50 transition-all group" data-testid="card-campaign-optimization">
              <CardContent className="p-8">
                <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-rose-500 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <DollarSign className="text-white text-xl" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Campaign Optimization</h3>
                <p className="text-slate-300 mb-4">
                  Optimize your ad campaigns with detailed attribution models and cross-platform tracking capabilities.
                </p>
                <div className="flex items-center text-primary font-medium">
                  Learn more <ArrowRight className="ml-2 h-4 w-4" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-dark-surface border-slate-700 hover:border-primary/50 transition-all group" data-testid="card-privacy-compliant">
              <CardContent className="p-8">
                <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Shield className="text-white text-xl" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Privacy Compliant</h3>
                <p className="text-slate-300 mb-4">
                  GDPR and CCPA compliant tracking with cookieless options and visitor consent management built-in.
                </p>
                <div className="flex items-center text-primary font-medium">
                  Learn more <ArrowRight className="ml-2 h-4 w-4" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-dark-surface/30" data-testid="how-it-works-section">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6" data-testid="how-it-works-title">How It Works</h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto" data-testid="how-it-works-description">
              Get started in minutes with our simple 3-step process. No technical expertise required.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center relative" data-testid="step-install">
              <div className="w-16 h-16 gradient-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-4">Install Tracking Code</h3>
              <p className="text-slate-300">
                Simply add one line of code to your website. Our smart pixel starts collecting visitor data immediately.
              </p>
              
              <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-primary to-transparent"></div>
            </div>

            <div className="text-center relative" data-testid="step-analyze">
              <div className="w-16 h-16 bg-gradient-to-r from-secondary to-purple-400 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-4">Analyze & Segment</h3>
              <p className="text-slate-300">
                Our AI automatically segments your audience based on behavior, creating actionable insights and recommendations.
              </p>
              
              <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-secondary to-transparent"></div>
            </div>

            <div className="text-center" data-testid="step-optimize">
              <div className="w-16 h-16 gradient-accent rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-4">Optimize Campaigns</h3>
              <p className="text-slate-300">
                Use detailed audience segments to create targeted ad campaigns and reduce your remarketing costs by 15%.
              </p>
            </div>
          </div>
          
          <div className="text-center mt-12">
            <Button className="gradient-primary px-8 py-4 text-lg font-semibold hover:opacity-90 transition-all shadow-lg" data-testid="button-start-trial-cta">
              Start Your Free Trial
            </Button>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section id="benefits" className="py-20 px-6" data-testid="benefits-section">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6" data-testid="benefits-title">Proven Results That Impact Your Bottom Line</h2>
              <p className="text-xl text-slate-300 mb-8" data-testid="benefits-description">
                Our platform has helped thousands of businesses reduce advertising waste and increase conversion rates through better audience insights.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start" data-testid="benefit-cost-reduction">
                  <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center mr-4 mt-1">
                    <span className="text-white text-sm">%</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">15% Average Cost Reduction</h3>
                    <p className="text-slate-300">Stop wasting ad spend on unqualified traffic. Target the right audience segments for better ROI.</p>
                  </div>
                </div>
                
                <div className="flex items-start" data-testid="benefit-conversion-rate">
                  <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center mr-4 mt-1">
                    <BarChart3 className="text-white text-sm" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">2.3x Higher Conversion Rates</h3>
                    <p className="text-slate-300">Precision targeting based on visitor behavior leads to significantly better campaign performance.</p>
                  </div>
                </div>
                
                <div className="flex items-start" data-testid="benefit-time-saved">
                  <div className="w-8 h-8 bg-secondary rounded-lg flex items-center justify-center mr-4 mt-1">
                    <Clock className="text-white text-sm" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">5 Hours/Week Time Saved</h3>
                    <p className="text-slate-300">Automated insights and recommendations eliminate manual data analysis and guesswork.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative" data-testid="benefits-image">
              <img 
                src="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="Business growth analytics showing conversion improvements" 
                className="rounded-2xl shadow-2xl" 
              />
              
              <div className="absolute inset-0 bg-dark-bg/80 rounded-2xl flex items-center justify-center">
                <div className="text-center">
                  <div className="text-5xl font-bold text-accent mb-2">15%</div>
                  <div className="text-xl font-medium mb-4">Average Cost Reduction</div>
                  <div className="text-sm text-slate-400">Typical results within 30 days</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Audience Segmentation */}
      <section className="py-20 bg-dark-surface/30" data-testid="audience-segmentation-section">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6" data-testid="segmentation-title">Advanced Audience Segmentation</h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto" data-testid="segmentation-description">
              Go beyond basic demographics. Our AI-powered segmentation creates detailed audience profiles based on behavior, intent, and engagement patterns.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="bg-dark-surface border-slate-700" data-testid="segment-behavioral">
              <CardContent className="p-6">
                <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center mb-4">
                  <MousePointer className="text-blue-400" />
                </div>
                <h3 className="font-semibold mb-2">Behavioral Segments</h3>
                <p className="text-sm text-slate-400">Page views, time on site, scroll depth, click patterns</p>
              </CardContent>
            </Card>
            
            <Card className="bg-dark-surface border-slate-700" data-testid="segment-purchase-intent">
              <CardContent className="p-6">
                <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center mb-4">
                  <ShoppingCart className="text-green-400" />
                </div>
                <h3 className="font-semibold mb-2">Purchase Intent</h3>
                <p className="text-sm text-slate-400">Product views, cart additions, checkout behavior</p>
              </CardContent>
            </Card>
            
            <Card className="bg-dark-surface border-slate-700" data-testid="segment-geographic">
              <CardContent className="p-6">
                <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center mb-4">
                  <Globe className="text-purple-400" />
                </div>
                <h3 className="font-semibold mb-2">Geographic Data</h3>
                <p className="text-sm text-slate-400">Location, language, timezone-based targeting</p>
              </CardContent>
            </Card>
            
            <Card className="bg-dark-surface border-slate-700" data-testid="segment-device-tech">
              <CardContent className="p-6">
                <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center mb-4">
                  <Smartphone className="text-orange-400" />
                </div>
                <h3 className="font-semibold mb-2">Device & Tech</h3>
                <p className="text-sm text-slate-400">Device type, browser, screen size, connection speed</p>
              </CardContent>
            </Card>
          </div>
          
          <div className="mt-12 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-8 border border-primary/20" data-testid="realtime-updates-cta">
            <div className="text-center">
              <h3 className="text-2xl font-bold mb-4">Real-time Segment Updates</h3>
              <p className="text-slate-300 mb-6 max-w-2xl mx-auto">
                Audience segments update automatically as visitor behavior changes, ensuring your remarketing campaigns always target the most relevant prospects.
              </p>
              <Button className="gradient-primary px-6 py-3 font-semibold hover:opacity-90 transition-all" data-testid="button-explore-segmentation">
                Explore Segmentation Features
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-6" data-testid="testimonials-section">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6" data-testid="testimonials-title">Trusted by Marketing Teams Worldwide</h2>
            <p className="text-xl text-slate-300" data-testid="testimonials-description">See how Profitable Pixels has transformed their advertising ROI</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-dark-surface border-slate-700" data-testid="testimonial-sarah">
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  <div className="flex text-yellow-400">
                    <Star className="fill-current" />
                    <Star className="fill-current" />
                    <Star className="fill-current" />
                    <Star className="fill-current" />
                    <Star className="fill-current" />
                  </div>
                </div>
                <blockquote className="text-slate-300 mb-6">
                  "We reduced our Facebook ad costs by 18% in the first month. The audience segmentation is incredibly detailed and actionable."
                </blockquote>
                <div className="flex items-center">
                  <div className="w-10 h-10 gradient-primary rounded-full flex items-center justify-center mr-3">
                    <span className="text-white font-semibold">SM</span>
                  </div>
                  <div>
                    <div className="font-semibold">Sarah Mitchell</div>
                    <div className="text-sm text-slate-400">Marketing Director, TechCorp</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-dark-surface border-slate-700" data-testid="testimonial-mike">
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  <div className="flex text-yellow-400">
                    <Star className="fill-current" />
                    <Star className="fill-current" />
                    <Star className="fill-current" />
                    <Star className="fill-current" />
                    <Star className="fill-current" />
                  </div>
                </div>
                <blockquote className="text-slate-300 mb-6">
                  "The real-time insights helped us identify our best-converting traffic sources and double down on what works. Game changer!"
                </blockquote>
                <div className="flex items-center">
                  <div className="w-10 h-10 gradient-accent rounded-full flex items-center justify-center mr-3">
                    <span className="text-white font-semibold">MR</span>
                  </div>
                  <div>
                    <div className="font-semibold">Mike Rodriguez</div>
                    <div className="text-sm text-slate-400">Growth Manager, StartupXYZ</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-dark-surface border-slate-700" data-testid="testimonial-jennifer">
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  <div className="flex text-yellow-400">
                    <Star className="fill-current" />
                    <Star className="fill-current" />
                    <Star className="fill-current" />
                    <Star className="fill-current" />
                    <Star className="fill-current" />
                  </div>
                </div>
                <blockquote className="text-slate-300 mb-6">
                  "Implementation was seamless. Within 48 hours we had actionable insights that immediately improved our campaign targeting."
                </blockquote>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-gradient-to-r from-secondary to-purple-400 rounded-full flex items-center justify-center mr-3">
                    <span className="text-white font-semibold">JC</span>
                  </div>
                  <div>
                    <div className="font-semibold">Jennifer Chen</div>
                    <div className="text-sm text-slate-400">Digital Marketing Lead, RetailPlus</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Demo */}
      <section id="contact" className="py-20 bg-gradient-to-r from-primary/10 to-secondary/10 px-6" data-testid="contact-section">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-6" data-testid="contact-title">Ready to Reduce Your Marketing Costs?</h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto" data-testid="contact-description">
              Get a personalized demo and see how Profitable Pixels can optimize your campaigns. No commitment required.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <h3 className="text-2xl font-semibold mb-6" data-testid="what-you-get-title">What You'll Get:</h3>
              <div className="space-y-4 mb-8">
                <div className="flex items-start" data-testid="benefit-audit">
                  <CheckCircle className="text-accent mr-3 mt-1 h-5 w-5" />
                  <div>
                    <div className="font-semibold">Custom Analytics Audit</div>
                    <div className="text-slate-400 text-sm">Free analysis of your current tracking setup</div>
                  </div>
                </div>
                <div className="flex items-start" data-testid="benefit-roi-report">
                  <CheckCircle className="text-accent mr-3 mt-1 h-5 w-5" />
                  <div>
                    <div className="font-semibold">ROI Projection Report</div>
                    <div className="text-slate-400 text-sm">Estimated savings for your advertising budget</div>
                  </div>
                </div>
                <div className="flex items-start" data-testid="benefit-implementation">
                  <CheckCircle className="text-accent mr-3 mt-1 h-5 w-5" />
                  <div>
                    <div className="font-semibold">Implementation Strategy</div>
                    <div className="text-slate-400 text-sm">Step-by-step plan for your specific needs</div>
                  </div>
                </div>
                <div className="flex items-start" data-testid="benefit-trial">
                  <CheckCircle className="text-accent mr-3 mt-1 h-5 w-5" />
                  <div>
                    <div className="font-semibold">30-Day Free Trial</div>
                    <div className="text-slate-400 text-sm">Full access to all premium features</div>
                  </div>
                </div>
              </div>
              
              <div className="border-t border-slate-700 pt-6">
                <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-primary" />
                    <div>
                      <div className="text-sm text-slate-400">Call us today</div>
                      <a href="tel:+12159862785" className="text-lg font-semibold hover:text-primary transition-colors" data-testid="contact-phone">(215) 986 2785</a>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-primary" />
                    <div>
                      <div className="text-sm text-slate-400">Email us</div>
                      <a href="mailto:hello@profitablepixels.com" className="font-semibold hover:text-primary transition-colors" data-testid="contact-email">hello@profitablepixels.com</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <Card className="bg-dark-surface border-slate-700" data-testid="contact-form">
              <CardContent className="p-8">
                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName" className="text-sm font-medium text-slate-300 mb-2">First Name *</Label>
                      <Input 
                        id="firstName"
                        type="text" 
                        value={formData.firstName}
                        onChange={(e) => handleInputChange('firstName', e.target.value)}
                        placeholder="John" 
                        className="bg-dark-bg border-slate-600 text-slate-50 placeholder-slate-500 focus:border-primary" 
                        required 
                        data-testid="input-first-name"
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName" className="text-sm font-medium text-slate-300 mb-2">Last Name *</Label>
                      <Input 
                        id="lastName"
                        type="text" 
                        value={formData.lastName}
                        onChange={(e) => handleInputChange('lastName', e.target.value)}
                        placeholder="Doe" 
                        className="bg-dark-bg border-slate-600 text-slate-50 placeholder-slate-500 focus:border-primary" 
                        required 
                        data-testid="input-last-name"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="email" className="text-sm font-medium text-slate-300 mb-2">Business Email *</Label>
                    <Input 
                      id="email"
                      type="email" 
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      placeholder="john@company.com" 
                      className="bg-dark-bg border-slate-600 text-slate-50 placeholder-slate-500 focus:border-primary" 
                      required 
                      data-testid="input-email"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="company" className="text-sm font-medium text-slate-300 mb-2">Company Name</Label>
                    <Input 
                      id="company"
                      type="text" 
                      value={formData.company}
                      onChange={(e) => handleInputChange('company', e.target.value)}
                      placeholder="Your Company" 
                      className="bg-dark-bg border-slate-600 text-slate-50 placeholder-slate-500 focus:border-primary" 
                      data-testid="input-company"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="website" className="text-sm font-medium text-slate-300 mb-2">Website URL</Label>
                    <Input 
                      id="website"
                      type="url" 
                      value={formData.website}
                      onChange={(e) => handleInputChange('website', e.target.value)}
                      placeholder="https://yourcompany.com" 
                      className="bg-dark-bg border-slate-600 text-slate-50 placeholder-slate-500 focus:border-primary" 
                      data-testid="input-website"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="adSpend" className="text-sm font-medium text-slate-300 mb-2">Current Monthly Ad Spend</Label>
                    <Select value={formData.adSpend} onValueChange={(value) => handleInputChange('adSpend', value)}>
                      <SelectTrigger className="bg-dark-bg border-slate-600 text-slate-50 focus:border-primary" data-testid="select-ad-spend">
                        <SelectValue placeholder="Select range" />
                      </SelectTrigger>
                      <SelectContent className="bg-dark-bg border-slate-600">
                        <SelectItem value="0-1000">$0 - $1,000</SelectItem>
                        <SelectItem value="1000-5000">$1,000 - $5,000</SelectItem>
                        <SelectItem value="5000-10000">$5,000 - $10,000</SelectItem>
                        <SelectItem value="10000+">$10,000+</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="w-full gradient-primary px-8 py-4 text-lg font-semibold hover:opacity-90 transition-all shadow-lg"
                    disabled={contactMutation.isPending}
                    data-testid="button-submit-demo"
                  >
                    {contactMutation.isPending ? "Submitting..." : "Get Your Free Demo"}
                  </Button>
                  
                  <p className="text-xs text-slate-400 text-center" data-testid="privacy-notice">
                    By submitting this form, you agree to our privacy policy. We'll never spam you or share your information.
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark-surface py-16 px-6" data-testid="footer">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-6" data-testid="footer-logo">
                <img src="/logo.png" alt="Profitable Pixels Logo" className="w-10 h-10" />
                <span className="text-xl font-bold text-slate-50">Profitable Pixels</span>
              </div>
              <p className="text-slate-400 mb-6" data-testid="footer-description">
                Advanced web analytics that helps businesses reduce remarketing costs and maximize conversions through intelligent audience segmentation.
              </p>
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-2 text-slate-400">
                  <Phone className="w-4 h-4" />
                  <a href="tel:+12159862785" className="hover:text-primary transition-colors" data-testid="footer-phone">(215) 986 2785</a>
                </div>
                <div className="flex items-center gap-2 text-slate-400">
                  <Mail className="w-4 h-4" />
                  <a href="mailto:hello@profitablepixels.com" className="hover:text-primary transition-colors" data-testid="footer-email">hello@profitablepixels.com</a>
                </div>
              </div>
              <div className="flex space-x-4" data-testid="social-links">
                <a href="#" className="text-slate-400 hover:text-primary transition-colors" data-testid="link-twitter">
                  <Twitter className="h-5 w-5" />
                </a>
                <a href="#" className="text-slate-400 hover:text-primary transition-colors" data-testid="link-linkedin">
                  <Linkedin className="h-5 w-5" />
                </a>
                <a href="#" className="text-slate-400 hover:text-primary transition-colors" data-testid="link-github">
                  <Github className="h-5 w-5" />
                </a>
              </div>
            </div>
            
            <div data-testid="footer-product">
              <h4 className="font-semibold text-slate-50 mb-6">Product</h4>
              <div className="space-y-3">
                <a href="#" className="block text-slate-400 hover:text-primary transition-colors" data-testid="link-features">Features</a>
                <a href="#" className="block text-slate-400 hover:text-primary transition-colors" data-testid="link-integrations">Integrations</a>
                <a href="#" className="block text-slate-400 hover:text-primary transition-colors" data-testid="link-api">API Documentation</a>
                <a href="#" className="block text-slate-400 hover:text-primary transition-colors" data-testid="link-changelog">Changelog</a>
              </div>
            </div>
            
            <div data-testid="footer-resources">
              <h4 className="font-semibold text-slate-50 mb-6">Resources</h4>
              <div className="space-y-3">
                <a href="#" className="block text-slate-400 hover:text-primary transition-colors" data-testid="link-blog">Blog</a>
                <a href="#" className="block text-slate-400 hover:text-primary transition-colors" data-testid="link-case-studies">Case Studies</a>
                <a href="#" className="block text-slate-400 hover:text-primary transition-colors" data-testid="link-help">Help Center</a>
                <a href="#" className="block text-slate-400 hover:text-primary transition-colors" data-testid="link-webinars">Webinars</a>
              </div>
            </div>
            
            <div data-testid="footer-company">
              <h4 className="font-semibold text-slate-50 mb-6">Company</h4>
              <div className="space-y-3">
                <a href="#" className="block text-slate-400 hover:text-primary transition-colors" data-testid="link-about">About</a>
                <a href="#" className="block text-slate-400 hover:text-primary transition-colors" data-testid="link-careers">Careers</a>
                <Link href="/locations" className="block text-slate-400 hover:text-primary transition-colors" data-testid="link-montgomery-county">Montgomery County</Link>
                <a href="#" className="block text-slate-400 hover:text-primary transition-colors" data-testid="link-contact">Contact</a>
                <a href="#" className="block text-slate-400 hover:text-primary transition-colors" data-testid="link-privacy">Privacy Policy</a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-slate-700 mt-12 pt-8" data-testid="footer-bottom">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-slate-400 text-sm" data-testid="copyright">
                © 2024 Profitable Pixels. All rights reserved.
              </p>
              <div className="flex items-center space-x-6 mt-4 md:mt-0" data-testid="legal-links">
                <a href="#" className="text-slate-400 hover:text-primary transition-colors text-sm" data-testid="link-terms">Terms of Service</a>
                <a href="#" className="text-slate-400 hover:text-primary transition-colors text-sm" data-testid="link-privacy-footer">Privacy Policy</a>
                <a href="#" className="text-slate-400 hover:text-primary transition-colors text-sm" data-testid="link-gdpr">GDPR</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
