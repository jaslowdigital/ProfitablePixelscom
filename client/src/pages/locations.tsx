import { Link } from "wouter";
import { montgomeryCountyLocations } from "@shared/locations";
import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, ArrowRight } from "lucide-react";

export default function LocationsPage() {
  const groupedLocations = montgomeryCountyLocations.reduce((acc, location) => {
    const firstLetter = location.name[0].toUpperCase();
    if (!acc[firstLetter]) {
      acc[firstLetter] = [];
    }
    acc[firstLetter].push(location);
    return acc;
  }, {} as Record<string, typeof montgomeryCountyLocations>);

  const sortedLetters = Object.keys(groupedLocations).sort();

  return (
    <>
      <Helmet>
        <title>Business Marketing Services in Montgomery County, PA | All Locations</title>
        <meta name="description" content="Professional business marketing services across Montgomery County, Pennsylvania. Serving 76 communities with AI-powered analytics, audience segmentation, and conversion tracking." />
        
        <meta property="og:title" content="Business Marketing Services in Montgomery County, PA | All Locations" />
        <meta property="og:description" content="Professional business marketing services across Montgomery County, Pennsylvania. Serving 76 communities with AI-powered analytics." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://profitablepixels.com/locations" />
        
        <link rel="canonical" content="https://profitablepixels.com/locations" />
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
        <section className="pt-24 pb-20 bg-gradient-to-r from-yellow-600 to-yellow-500">
          <div className="container mx-auto px-6 text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-black mb-6" data-testid="locations-title">
              Montgomery County Business Marketing
            </h1>
            <p className="text-xl text-black/80 mb-8 max-w-3xl mx-auto">
              Professional digital marketing and analytics services across {montgomeryCountyLocations.length} communities in Montgomery County, Pennsylvania
            </p>
            <Button size="lg" className="bg-black hover:bg-slate-800 text-yellow-400 font-semibold">
              <Link href="/#demo-form">Request Free Demo</Link>
            </Button>
          </div>
        </section>

        {/* Locations Grid */}
        <section className="py-20">
          <div className="container mx-auto px-6">
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-center mb-4 text-yellow-400">
                Find Marketing Services in Your Area
              </h2>
              <p className="text-center text-slate-300 max-w-2xl mx-auto">
                Click on your location to learn about our local marketing services, including web analytics, 
                audience segmentation, conversion tracking, and AI-powered insights.
              </p>
            </div>

            {sortedLetters.map(letter => (
              <div key={letter} className="mb-12">
                <h3 className="text-2xl font-bold text-yellow-400 mb-6 pb-2 border-b border-slate-700">
                  {letter}
                </h3>
                <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {groupedLocations[letter].map(location => (
                    <Link key={location.slug} href={`/location/${location.slug}`}>
                      <Card className="bg-slate-800/50 border-slate-700 hover:border-yellow-500 hover:bg-slate-800 transition-all cursor-pointer h-full" data-testid={`location-card-${location.slug}`}>
                        <CardContent className="p-6">
                          <div className="flex items-start gap-3">
                            <MapPin className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-1" />
                            <div className="flex-1">
                              <h4 className="font-bold text-white mb-1">{location.name}</h4>
                              <p className="text-sm text-slate-400 mb-2">{location.county}, {location.stateAbbr}</p>
                              <div className="flex items-center text-yellow-400 text-sm font-medium">
                                View Services
                                <ArrowRight className="w-4 h-4 ml-1" />
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Service Highlights */}
        <section className="py-20 bg-slate-900/50">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl font-bold text-center mb-12 text-yellow-400">
              What We Offer Across Montgomery County
            </h2>
            
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <Card className="bg-slate-800/50 border-slate-700">
                <CardContent className="p-6 text-center">
                  <div className="text-4xl font-bold text-yellow-400 mb-2">15%</div>
                  <h5 className="font-bold mb-2 text-white">Cost Reduction</h5>
                  <p className="text-slate-300 text-sm">
                    Reduce remarketing costs through intelligent optimization
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 border-slate-700">
                <CardContent className="p-6 text-center">
                  <div className="text-4xl font-bold text-yellow-400 mb-2">2.3x</div>
                  <h6 className="font-bold mb-2 text-white">Higher Conversions</h6>
                  <p className="text-slate-300 text-sm">
                    Achieve superior conversion rates with precision targeting
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 border-slate-700">
                <CardContent className="p-6 text-center">
                  <div className="text-4xl font-bold text-yellow-400 mb-2">24/7</div>
                  <h6 className="font-bold mb-2 text-white">Real-Time Analytics</h6>
                  <p className="text-slate-300 text-sm">
                    Monitor performance with live dashboards and insights
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-br from-yellow-600 to-yellow-500">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold text-black mb-6">
              Ready to Grow Your Montgomery County Business?
            </h2>
            <p className="text-xl text-black/80 mb-8 max-w-2xl mx-auto">
              Get started with a free consultation and discover how Profitable Pixels can transform your marketing ROI.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-black hover:bg-slate-800 text-yellow-400 font-semibold">
                <Link href="/#demo-form">Schedule Consultation</Link>
              </Button>
              <Button size="lg" variant="outline" className="border-black text-black hover:bg-black/10">
                <Link href="/#contact">Contact Our Team</Link>
              </Button>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
