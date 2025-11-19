import { useRoute, Link } from "wouter";
import { getLocationBySlug, montgomeryCountyLocations } from "@shared/locations";
import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Target, 
  Zap, 
  Shield,
  CheckCircle2,
  ArrowRight,
  MapPin,
  Phone,
  Mail
} from "lucide-react";

export default function LocationPage() {
  const [, params] = useRoute<{ location: string }>("/location/:location");
  const location = params?.location ? getLocationBySlug(params.location) : null;

  if (!location) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Location Not Found</h1>
          <p className="text-slate-400 mb-8">The location you're looking for doesn't exist.</p>
          <Link href="/">
            <Button>Return Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  const heroImageUrl = `/hero-images/${location.slug}-business-marketing.jpg`;
  const absoluteHeroImageUrl = `https://profitablepixels.com/hero-images/${location.slug}-business-marketing.jpg`;

  const generateSchemaMarkup = () => {
    return {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "LocalBusiness",
          "@id": `https://profitablepixels.com/location/${location.slug}#business`,
          "name": `Profitable Pixels - ${location.name} ${location.serviceName}`,
          "description": location.metaDescription,
          "url": `https://profitablepixels.com/location/${location.slug}`,
          "telephone": "+1-555-PROFITABLE",
          "email": "hello@profitablepixels.com",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": location.name,
            "addressRegion": location.stateAbbr,
            "addressCounty": location.county,
            "addressCountry": "US"
          },
          "geo": {
            "@type": "GeoCoordinates",
            "addressCountry": "US"
          },
          "areaServed": {
            "@type": "City",
            "name": location.name,
            "containedIn": {
              "@type": "AdministrativeArea",
              "name": location.county
            }
          },
          "priceRange": "$$",
          "openingHours": "Mo-Fr 09:00-17:00"
        },
        {
          "@type": "Service",
          "@id": `https://profitablepixels.com/location/${location.slug}#service`,
          "serviceType": "Digital Marketing Services",
          "name": `${location.name} ${location.serviceName}`,
          "description": `Professional ${location.serviceName.toLowerCase()} services in ${location.name}, ${location.stateAbbr} including web analytics, audience segmentation, conversion tracking, and AI-powered marketing insights.`,
          "provider": {
            "@id": `https://profitablepixels.com/location/${location.slug}#business`
          },
          "areaServed": {
            "@type": "City",
            "name": location.name
          },
          "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Marketing Services",
            "itemListElement": [
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Web Analytics & Tracking"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Audience Segmentation"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Conversion Tracking"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "AI-Powered Marketing Insights"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Remarketing Optimization"
                }
              }
            ]
          }
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://profitablepixels.com"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Locations",
              "item": "https://profitablepixels.com/locations"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": `${location.name} ${location.serviceName}`,
              "item": `https://profitablepixels.com/location/${location.slug}`
            }
          ]
        }
      ]
    };
  };

  return (
    <>
      <Helmet>
        <title>{location.metaTitle}</title>
        <meta name="description" content={location.metaDescription} />
        
        <meta property="og:title" content={location.metaTitle} />
        <meta property="og:description" content={location.metaDescription} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`https://profitablepixels.com/location/${location.slug}`} />
        <meta property="og:image" content={absoluteHeroImageUrl} />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={location.metaTitle} />
        <meta name="twitter:description" content={location.metaDescription} />
        <meta name="twitter:image" content={absoluteHeroImageUrl} />
        
        <meta name="geo.region" content={`US-${location.stateAbbr}`} />
        <meta name="geo.placename" content={location.name} />
        
        <link rel="canonical" content={`https://profitablepixels.com/location/${location.slug}`} />
        
        <script type="application/ld+json">
          {JSON.stringify(generateSchemaMarkup())}
        </script>
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
        {/* Header */}
        <header className="fixed top-0 w-full z-50 bg-slate-950/95 backdrop-blur-sm border-b border-slate-800" data-testid="header-navigation">
          <nav className="container mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <Link href="/" className="flex items-center space-x-2" data-testid="logo-brand">
                <img src="/logo.png" alt="Profitable Pixels Logo" className="w-10 h-10" />
                <span className="text-xl font-bold text-slate-50">Profitable Pixels</span>
              </Link>
              
              <div className="hidden md:flex items-center space-x-8" data-testid="nav-links">
                <Link href="/#features" className="text-slate-300 hover:text-yellow-400 transition-colors" data-testid="link-features">Features</Link>
                <Link href="/#how-it-works" className="text-slate-300 hover:text-yellow-400 transition-colors" data-testid="link-how-it-works">How It Works</Link>
                <Link href="/#benefits" className="text-slate-300 hover:text-yellow-400 transition-colors" data-testid="link-benefits">Benefits</Link>
                <Link href="/#contact" className="text-slate-300 hover:text-yellow-400 transition-colors" data-testid="link-contact">Contact</Link>
              </div>
              
              <div className="flex items-center space-x-4" data-testid="header-actions">
                <Button variant="ghost" className="text-slate-300 hover:text-yellow-400" data-testid="button-sign-in">
                  Sign In
                </Button>
                <Button className="bg-yellow-500 hover:bg-yellow-600 text-black px-6 py-2 font-medium" data-testid="button-get-started">
                  <Link href="/#demo-form">Get Started</Link>
                </Button>
              </div>
            </div>
          </nav>
        </header>

        {/* Hero Section */}
        <section 
          className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden pt-20"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url(${heroImageUrl})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }}
          data-testid="hero-section"
        >
          <img 
            src={heroImageUrl} 
            alt={location.heroImageAlt}
            className="hidden"
            loading="eager"
          />
          
          <div className="relative z-10 container mx-auto px-6 text-center">
            <nav className="mb-6 text-sm">
              <ol className="flex items-center justify-center space-x-2 text-slate-400" itemScope itemType="https://schema.org/BreadcrumbList">
                <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
                  <Link href="/" className="hover:text-yellow-400 transition-colors" itemProp="item">
                    <span itemProp="name">Home</span>
                  </Link>
                  <meta itemProp="position" content="1" />
                </li>
                <li><ArrowRight className="w-4 h-4" /></li>
                <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
                  <Link href="/locations" className="hover:text-yellow-400 transition-colors" itemProp="item">
                    <span itemProp="name">Locations</span>
                  </Link>
                  <meta itemProp="position" content="2" />
                </li>
                <li><ArrowRight className="w-4 h-4" /></li>
                <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
                  <span className="text-yellow-400" itemProp="name">{location.name}</span>
                  <meta itemProp="position" content="3" />
                </li>
              </ol>
            </nav>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-400 bg-clip-text text-transparent" data-testid="page-title">
              {location.h1}
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-300 mb-8 max-w-3xl mx-auto">
              Transform Your Marketing ROI in {location.name}, {location.state}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold" data-testid="cta-demo">
                <Link href="/#demo-form">Request Free Demo</Link>
              </Button>
              <Button size="lg" variant="outline" className="border-yellow-500 text-yellow-400 hover:bg-yellow-500/10" data-testid="cta-contact">
                <Link href="/#contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Service Overview */}
        <section className="py-20 bg-slate-900/50">
          <div className="container mx-auto px-6">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-6 bg-gradient-to-r from-yellow-400 to-yellow-300 bg-clip-text text-transparent">
              Professional Digital Marketing Services in {location.name}
            </h2>
            
            <h3 className="text-2xl text-center text-slate-300 mb-12 max-w-4xl mx-auto">
              Data-Driven Marketing Solutions for {location.county} Businesses
            </h3>
            
            <p className="text-lg text-slate-300 mb-8 max-w-4xl mx-auto text-center">
              Serving businesses in {location.name}, {location.stateAbbr}, Profitable Pixels delivers cutting-edge digital marketing analytics 
              and optimization services. Our AI-powered platform helps local businesses reduce remarketing costs, 
              increase conversion rates, and maximize marketing ROI through advanced audience segmentation and real-time tracking.
            </p>

            <div className="grid md:grid-cols-3 gap-8 mt-16">
              <Card className="bg-slate-800/50 border-slate-700">
                <CardContent className="p-6">
                  <TrendingUp className="w-12 h-12 text-yellow-400 mb-4" />
                  <h4 className="text-xl font-bold mb-3 text-white">15% Cost Reduction</h4>
                  <p className="text-slate-300">
                    Reduce remarketing spend while maintaining performance through intelligent audience targeting and campaign optimization.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 border-slate-700">
                <CardContent className="p-6">
                  <Target className="w-12 h-12 text-yellow-400 mb-4" />
                  <h5 className="text-xl font-bold mb-3 text-white">2.3x Higher Conversions</h5>
                  <p className="text-slate-300">
                    Achieve superior conversion rates with precision audience segmentation and behavioral tracking for {location.name} customers.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 border-slate-700">
                <CardContent className="p-6">
                  <Zap className="w-12 h-12 text-yellow-400 mb-4" />
                  <h6 className="text-xl font-bold mb-3 text-white">Real-Time Analytics</h6>
                  <p className="text-slate-300">
                    Make data-driven decisions instantly with live dashboards, automated reporting, and predictive AI insights.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Core Services Section */}
        <section className="py-20 bg-slate-950">
          <div className="container mx-auto px-6">
            <h2 className="text-4xl font-bold text-center mb-16 text-yellow-400">
              Comprehensive Marketing Analytics for {location.name} Businesses
            </h2>

            <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
              <div>
                <h3 className="text-2xl font-bold mb-4 flex items-center gap-3">
                  <BarChart3 className="text-yellow-400" />
                  Advanced Web Analytics
                </h3>
                <p className="text-slate-300 mb-4">
                  Track every visitor interaction across your website with enterprise-grade analytics tools. Monitor user behavior, 
                  page performance, and conversion funnels to identify optimization opportunities specific to the {location.name} market.
                </p>
                <ul className="space-y-2 text-slate-300">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                    <span>Real-time visitor tracking and session recording</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                    <span>Heatmaps and click tracking for UX optimization</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                    <span>Custom event tracking and goal monitoring</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-4 flex items-center gap-3">
                  <Users className="text-yellow-400" />
                  Intelligent Audience Segmentation
                </h3>
                <p className="text-slate-300 mb-4">
                  Leverage AI-powered segmentation to categorize your {location.name} audience by behavior, demographics, and purchase intent. 
                  Create hyper-targeted campaigns that resonate with local customer preferences and drive measurable results.
                </p>
                <ul className="space-y-2 text-slate-300">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                    <span>Behavioral segmentation and predictive modeling</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                    <span>Geographic and demographic targeting</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                    <span>Customer lifetime value prediction</span>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-2xl font-bold mb-4 flex items-center gap-3">
                  <Target className="text-yellow-400" />
                  Conversion Tracking & Optimization
                </h4>
                <p className="text-slate-300 mb-4">
                  Monitor and optimize every step of your customer journey with precision conversion tracking. Identify bottlenecks, 
                  A/B test landing pages, and maximize ROI for {location.county} marketing campaigns.
                </p>
                <ul className="space-y-2 text-slate-300">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                    <span>Multi-touch attribution modeling</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                    <span>Funnel analysis and drop-off identification</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                    <span>Automated conversion rate optimization</span>
                  </li>
                </ul>
              </div>

              <div>
                <h5 className="text-2xl font-bold mb-4 flex items-center gap-3">
                  <Shield className="text-yellow-400" />
                  Compliance & Data Privacy
                </h5>
                <p className="text-slate-300 mb-4">
                  Maintain full GDPR and CCPA compliance while collecting valuable marketing data. Our platform ensures your {location.name} 
                  business meets all regulatory requirements without sacrificing analytical capabilities.
                </p>
                <ul className="space-y-2 text-slate-300">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                    <span>GDPR and CCPA compliant data collection</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                    <span>Secure data storage and encryption</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                    <span>Consent management and user privacy controls</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Local Market Focus */}
        <section className="py-20 bg-slate-900/50">
          <div className="container mx-auto px-6">
            <h2 className="text-4xl font-bold text-center mb-12 text-yellow-400">
              Why {location.name} Businesses Choose Profitable Pixels
            </h2>

            <div className="max-w-4xl mx-auto space-y-8">
              <div>
                <h3 className="text-2xl font-bold mb-3 text-white">Local Market Expertise</h3>
                <p className="text-slate-300 text-lg">
                  We understand the unique characteristics of the {location.name}, {location.stateAbbr} market. Our platform is optimized 
                  for businesses serving {location.county} customers, with insights tailored to local consumer behavior patterns, 
                  seasonal trends, and competitive dynamics.
                </p>
              </div>

              <div>
                <h4 className="text-2xl font-bold mb-3 text-white">Seamless Integration</h4>
                <p className="text-slate-300 text-lg">
                  Connect your existing marketing tools and platforms in minutes. Profitable Pixels integrates with Google Ads, 
                  Facebook Ads, CRM systems, e-commerce platforms, and email marketing tools—giving you a unified view of all 
                  marketing activities across channels.
                </p>
              </div>

              <div>
                <h5 className="text-2xl font-bold mb-3 text-white">Dedicated Support Team</h5>
                <p className="text-slate-300 text-lg">
                  Get personalized support from marketing analytics experts who understand {location.county} business challenges. 
                  Our team provides onboarding, training, and ongoing optimization recommendations to ensure you maximize your investment.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-br from-yellow-600 to-yellow-500">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
              Ready to Transform Your {location.name} Marketing?
            </h2>
            <p className="text-xl text-black/80 mb-8 max-w-2xl mx-auto">
              Join {location.county} businesses already reducing costs and increasing conversions with Profitable Pixels.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-black hover:bg-slate-800 text-yellow-400 font-semibold">
                <Link href="/#demo-form">Schedule Free Consultation</Link>
              </Button>
              <Button size="lg" variant="outline" className="border-black text-black hover:bg-black/10">
                <Link href="/#contact">Contact {location.name} Team</Link>
              </Button>
            </div>

            <div className="mt-12 flex flex-col md:flex-row gap-6 justify-center items-center text-black/80">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                <span>Serving {location.name}, {location.stateAbbr}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-5 h-5" />
                <span>+1-555-PROFITABLE</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-5 h-5" />
                <span>hello@profitablepixels.com</span>
              </div>
            </div>
          </div>
        </section>

        {/* Nearby Locations */}
        <section className="py-20 bg-slate-950">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl font-bold text-center mb-12 text-yellow-400">
              We Also Serve Nearby {location.county} Communities
            </h2>
            
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 max-w-6xl mx-auto">
              {montgomeryCountyLocations
                .filter(loc => loc.slug !== location.slug)
                .slice(0, 24)
                .map(loc => (
                  <Link 
                    key={loc.slug} 
                    href={`/location/${loc.slug}`}
                    className="text-center p-4 bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors border border-slate-800 hover:border-yellow-500"
                    data-testid={`nearby-location-${loc.slug}`}
                  >
                    <p className="text-slate-300 hover:text-yellow-400 font-medium">{loc.name}</p>
                  </Link>
                ))}
            </div>

            <div className="text-center mt-8">
              <Link href="/locations">
                <Button variant="outline" className="border-yellow-500 text-yellow-400 hover:bg-yellow-500/10">
                  View All {montgomeryCountyLocations.length} {location.county} Locations
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
