import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useEffect } from "react";
import { 
  Mic, 
  Heart, 
  BarChart3, 
  Leaf, 
  Star,
  Sparkles,
  Users2,
  GraduationCap,
  Presentation,
  Building,
  ArrowRight,
  CheckCircle
} from "lucide-react";

export default function Services() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const services = [
    {
      icon: BarChart3,
      title: "Full Life Report",
      category: "Analysis",
      description: "Based on six transformative sciences: Aura Scanning, Chakra Analysis, Astrology, Palmistry, Face Reading, and NLP",
      features: [
        "6-science integrated analysis",
        "Personalized action plan",
        "Strength & weakness mapping",
        "Life guidance roadmap"
      ],
      price: "Contact for pricing",
      duration: "2-3 hours consultation"
    },
    {
      icon: Leaf,
      title: "Chakra Healing & Aura Cleansing",
      category: "Healing",
      description: "Through guided meditation",
      features: [
        "Energy field assessment",
        "Chakra balancing techniques",
        "Guided meditation sessions",
        "Energy cleansing practices"
      ],
      price: "Contact for pricing",
      duration: "45-60 minutes"
    },
    {
      icon: Heart,
      title: "Life & Relationship Coaching",
      category: "Coaching",
      description: "For students, couples, parents, retired individuals, housewives, and professionals",
      features: [
        "Personal coaching sessions",
        "Relationship guidance",
        "Life transformation support",
        "Goal achievement strategies"
      ],
      price: "Contact for pricing",
      duration: "60-90 minutes"
    },
    {
      icon: Sparkles,
      title: "Emotional Healing",
      category: "Healing",
      description: "For stress, anxiety, overthinking, and trauma",
      features: [
        "Stress management techniques",
        "Anxiety relief methods",
        "Trauma healing support",
        "Emotional balance restoration"
      ],
      price: "Contact for pricing",
      duration: "60 minutes"
    },
    {
      icon: Star,
      title: "Self-Love & Self-Worth Coaching",
      category: "Coaching",
      description: "Using NLP and inner healing techniques",
      features: [
        "NLP techniques",
        "Inner healing practices",
        "Self-confidence building",
        "Self-acceptance guidance"
      ],
      price: "Contact for pricing",
      duration: "60-90 minutes"
    },
    {
      icon: GraduationCap,
      title: "Career & Life Path Guidance",
      category: "Guidance",
      description: "Aligned with your energy and astrological profile",
      features: [
        "Career path clarity",
        "Energy alignment assessment",
        "Astrological guidance",
        "Life purpose discovery"
      ],
      price: "Contact for pricing",
      duration: "60 minutes"
    },
    {
      icon: Users2,
      title: "Conflict Resolution Sessions",
      category: "Counseling",
      description: "For family, relationship, and workplace issues",
      features: [
        "Family conflict resolution",
        "Relationship mediation",
        "Workplace harmony",
        "Communication improvement"
      ],
      price: "Contact for pricing",
      duration: "75-90 minutes"
    },
    {
      icon: Mic,
      title: "Energy Balancing Sessions",
      category: "Healing",
      description: "To improve focus, emotional stability, and overall wellbeing",
      features: [
        "Focus enhancement",
        "Emotional stability",
        "Energy optimization",
        "Overall wellbeing improvement"
      ],
      price: "Contact for pricing",
      duration: "45-60 minutes"
    },
    {
      icon: Presentation,
      title: "Spiritual Growth & Mindset Transformation",
      category: "Transformation",
      description: "Through practical and intuitive guidance",
      features: [
        "Spiritual development",
        "Mindset shifts",
        "Practical guidance",
        "Intuitive insights"
      ],
      price: "Contact for pricing",
      duration: "60-90 minutes"
    }
  ];

  const benefits = [
    "Emotional & Mental Health Support",
    "Relationship & Family Healing",
    "Academic & Career Clarity",
    "Spiritual & Personal Growth",
    "Physical & Energy Balance",
    "Social & Adjustment Skills",
    "Life Transition Support",
    "Holistic Wellness Approach"
  ];

  const suitableFor = [
    "Students & Young Adults",
    "Working Professionals", 
    "Parents & Families",
    "Couples in Relationships",
    "Housewives & Homemakers",
    "Elderly Individuals",
    "Anyone Seeking Growth"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 py-3">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200/20 dark:bg-blue-400/10 rounded-full blur-3xl animate-float-slow"></div>
        <div className="absolute top-60 right-20 w-96 h-96 bg-indigo-200/20 dark:bg-indigo-400/10 rounded-full blur-3xl animate-float-delayed"></div>
        <div className="absolute bottom-40 left-1/3 w-80 h-80 bg-slate-200/20 dark:bg-slate-400/10 rounded-full blur-3xl animate-float"></div>
      </div>

      <div className="relative z-10 py-6">
        <div className="container mx-auto px-4">
          
          {/* Hero Section */}
          <section className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 gradient-text font-railway" data-testid="services-hero-title">
              Our Services
            </h1>
            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 mb-6 max-w-4xl mx-auto leading-relaxed">
              Comprehensive programs designed to transform your life through personalized coaching, 
              healing sessions, and spiritual guidance
            </p>
            <div className="flex flex-wrap justify-center gap-3 mb-6">
              {["All", "Coaching", "Healing", "Analysis", "Workshops", "Corporate"].map((category) => (
                <Button
                  key={category}
                  variant={category === "All" ? "default" : "outline"}
                  className={category === "All" 
                    ? "glass-card gradient-bg text-white border-0 px-8 py-3 text-lg font-semibold hover:scale-105 transition-all duration-300" 
                    : "glass-card border-white/20 hover:border-white/40 px-8 py-3 text-lg font-semibold hover:scale-105 transition-all duration-300"
                  }
                  data-testid={`filter-${category.toLowerCase()}`}
                >
                  {category}
                </Button>
              ))}
            </div>
          </section>

          {/* Services Grid */}
          <section className="mb-12">
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
              {services.map((service, index) => (
                <Card 
                  key={index} 
                  className="glass-card hover:scale-[1.02] transition-all duration-500 border-white/20 backdrop-blur-xl group"
                  data-testid={`service-card-${index}`}
                >
                  <CardContent className="p-8">
                    <div className="flex items-start justify-between mb-6">
                      <div className="w-16 h-16 glass-card gradient-bg rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <service.icon className="h-8 w-8 text-white" />
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium text-slate-500 dark:text-slate-400">{service.category}</div>
                        <div className="text-sm font-semibold text-slate-700 dark:text-slate-300">{service.duration}</div>
                      </div>
                    </div>
                    
                    <h3 className="text-2xl font-bold mb-4 text-slate-800 dark:text-slate-100 font-railway">{service.title}</h3>
                    <p className="text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
                      {service.description}
                    </p>
                    
                    <div className="mb-6">
                      <h4 className="font-semibold mb-4 text-slate-700 dark:text-slate-300">What's Included:</h4>
                      <ul className="space-y-3">
                        {service.features.slice(0, 3).map((feature, idx) => (
                          <li key={idx} className="flex items-center gap-3 text-slate-600 dark:text-slate-300">
                            <CheckCircle className="h-4 w-4 text-emerald-500 flex-shrink-0" />
                            <span className="text-sm leading-relaxed">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="flex items-center justify-between pt-4 border-t border-white/10">
                      <div>
                        <div className="text-xl font-bold gradient-text">{service.price}</div>
                      </div>
                      <Link href="/personal-consultancy">
                        <Button className="glass-card gradient-bg text-white px-6 py-3 hover:scale-105 transition-all duration-300 font-semibold">
                          Book Now
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Who Can Benefit Section */}
          <section className="mb-12">
            <div className="text-center mb-16">
              <h2 className="text-5xl md:text-6xl font-bold mb-6 gradient-text font-railway" data-testid="benefits-title">
                Who Can Benefit?
              </h2>
              <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
                Transformative guidance for every stage of life
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-12">
              <Card className="glass-card border-white/20 backdrop-blur-xl hover:scale-[1.02] transition-all duration-500">
                <CardContent className="p-10">
                  <h3 className="text-3xl font-bold mb-8 gradient-text font-railway">Areas We Address</h3>
                  <div className="grid grid-cols-1 gap-4">
                    {benefits.map((benefit, index) => (
                      <div 
                        key={index} 
                        className="flex items-center gap-4 p-4 glass-card border-white/10 rounded-xl hover:border-white/30 transition-all duration-300"
                        data-testid={`benefit-${index}`}
                      >
                        <CheckCircle className="h-6 w-6 text-emerald-500 flex-shrink-0" />
                        <span className="font-medium text-slate-700 dark:text-slate-300">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-card border-white/20 backdrop-blur-xl hover:scale-[1.02] transition-all duration-500">
                <CardContent className="p-10">
                  <h3 className="text-3xl font-bold mb-8 gradient-text font-railway">Suitable For Everyone</h3>
                  <div className="space-y-4">
                    {suitableFor.map((person, index) => (
                      <div 
                        key={index} 
                        className="flex items-center gap-4 p-4 glass-card border-white/10 rounded-xl hover:border-white/30 hover:scale-105 transition-all duration-300"
                        data-testid={`suitable-for-${index}`}
                      >
                        <Users2 className="h-6 w-6 text-blue-500 flex-shrink-0" />
                        <span className="font-semibold text-slate-700 dark:text-slate-300">{person}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Approach & Philosophy */}
          <section className="mb-12">
            <Card className="glass-card border-white/20 backdrop-blur-xl">
              <CardContent className="p-12">
                <div className="text-center mb-16">
                  <h2 className="text-5xl md:text-6xl font-bold mb-8 gradient-text font-railway">Our Approach</h2>
                  <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
                    Compassionate, professional, and results-oriented healing methodology
                  </p>
                </div>
                
                <div className="grid md:grid-cols-3 gap-12">
                  <div className="text-center group">
                    <div className="w-20 h-20 glass-card gradient-bg rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                      <Heart className="h-10 w-10 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold mb-4 text-slate-800 dark:text-slate-100 font-railway">Compassionate Care</h3>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                      Deep listening, non-judgmental support, and personalized attention for every client
                    </p>
                  </div>
                  
                  <div className="text-center group">
                    <div className="w-20 h-20 glass-card gradient-bg rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                      <Star className="h-10 w-10 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold mb-4 text-slate-800 dark:text-slate-100 font-railway">Holistic Integration</h3>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                      Combining ancient wisdom with modern techniques for complete transformation
                    </p>
                  </div>
                  
                  <div className="text-center group">
                    <div className="w-20 h-20 glass-card gradient-bg rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                      <CheckCircle className="h-10 w-10 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold mb-4 text-slate-800 dark:text-slate-100 font-railway">Proven Results</h3>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                      Over 10,000 lives transformed through evidence-based practices
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* CTA Section */}
          <section className="text-center">
            <Card className="glass-card gradient-bg text-white border-white/20 backdrop-blur-xl">
              <CardContent className="p-12">
                <h2 className="text-4xl md:text-5xl font-bold mb-8 font-railway">Ready to Transform Your Life?</h2>
                <p className="text-xl md:text-2xl mb-12 max-w-3xl mx-auto opacity-90 leading-relaxed">
                  Choose the service that resonates with you and begin your journey toward 
                  healing, growth, and happiness.
                </p>
                <div className="flex flex-col sm:flex-row gap-6 justify-center">
                  <Link href="/personal-consultancy">
                    <Button 
                      size="lg" 
                      className="glass-card bg-white text-slate-800 hover:bg-slate-50 px-10 py-4 text-lg font-semibold hover:scale-105 transition-all duration-300"
                      data-testid="services-cta-consultation"
                    >
                      Book a Consultation
                    </Button>
                  </Link>
                  <Link href="/webinar-registration">
                    <Button 
                      variant="outline" 
                      size="lg" 
                      className="glass-card border-2 border-white/50 text-white hover:bg-white hover:text-slate-800 px-10 py-4 text-lg font-semibold hover:scale-105 transition-all duration-300"
                      data-testid="services-cta-webinar"
                    >
                      Join Free Webinar
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </section>
        </div>
      </div>
    </div>
  );
}
