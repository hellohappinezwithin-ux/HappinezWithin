import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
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
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        
        {/* Hero Section */}
        <section className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6 gradient-text" data-testid="services-hero-title">
            Our Services
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Comprehensive programs designed to transform your life through personalized coaching, 
            healing sessions, and spiritual guidance
          </p>
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {["All", "Coaching", "Healing", "Analysis", "Workshops", "Corporate"].map((category) => (
              <Button
                key={category}
                variant={category === "All" ? "default" : "outline"}
                className={category === "All" ? "gradient-bg text-white" : ""}
                data-testid={`filter-${category.toLowerCase()}`}
              >
                {category}
              </Button>
            ))}
          </div>
        </section>

        {/* Services Grid */}
        <section className="mb-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card 
                key={index} 
                className="shadow-card hover:shadow-soft transition-all duration-300 card-hover"
                data-testid={`service-card-${index}`}
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 gradient-bg rounded-lg flex items-center justify-center">
                      <service.icon className="h-6 w-6 text-white" />
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-muted-foreground">{service.category}</div>
                      <div className="text-sm font-medium">{service.duration}</div>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                    {service.description}
                  </p>
                  
                  <div className="mb-4">
                    <h4 className="font-medium mb-2">What's Included:</h4>
                    <ul className="space-y-1">
                      {service.features.slice(0, 3).map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <CheckCircle className="h-3 w-3 text-primary" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-lg font-bold text-primary">{service.price}</div>
                    </div>
                    <Link href="/personal-consultancy">
                      <Button size="sm" className="gradient-bg text-white">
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
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 gradient-text" data-testid="benefits-title">
              Who Can Benefit from Happinez Within?
            </h2>
            <p className="text-xl text-muted-foreground">
              Transformative guidance for every stage of life
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="shadow-card">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6 text-primary">Areas We Address</h3>
                <div className="grid grid-cols-2 gap-4">
                  {benefits.map((benefit, index) => (
                    <div 
                      key={index} 
                      className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg"
                      data-testid={`benefit-${index}`}
                    >
                      <CheckCircle className="h-5 w-5 text-primary" />
                      <span className="text-sm font-medium">{benefit}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6 text-secondary">Suitable For Everyone</h3>
                <div className="space-y-4">
                  {suitableFor.map((person, index) => (
                    <div 
                      key={index} 
                      className="flex items-center gap-3 p-3 hover:bg-muted/30 rounded-lg transition-colors"
                      data-testid={`suitable-for-${index}`}
                    >
                      <Users2 className="h-5 w-5 text-secondary" />
                      <span className="font-medium">{person}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Approach & Philosophy */}
        <section className="mb-16">
          <Card className="shadow-soft bg-gradient-to-r from-primary/5 to-secondary/5">
            <CardContent className="p-8">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-4 gradient-text">Our Approach</h2>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                  Compassionate, professional, and results-oriented healing methodology
                </p>
              </div>
              
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 gradient-bg rounded-full flex items-center justify-center mx-auto mb-4">
                    <Heart className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Compassionate Care</h3>
                  <p className="text-muted-foreground">
                    Deep listening, non-judgmental support, and personalized attention for every client
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 gradient-bg rounded-full flex items-center justify-center mx-auto mb-4">
                    <Star className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Holistic Integration</h3>
                  <p className="text-muted-foreground">
                    Combining ancient wisdom with modern techniques for complete transformation
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 gradient-bg rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Proven Results</h3>
                  <p className="text-muted-foreground">
                    Over 10,000 lives transformed through evidence-based practices
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* CTA Section */}
        <section className="text-center">
          <Card className="shadow-soft gradient-bg text-white">
            <CardContent className="p-8">
              <h2 className="text-3xl font-bold mb-6">Ready to Transform Your Life?</h2>
              <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
                Choose the service that resonates with you and begin your journey toward 
                healing, growth, and happiness.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/personal-consultancy">
                  <Button 
                    size="lg" 
                    className="bg-white text-primary hover:bg-gray-50"
                    data-testid="services-cta-consultation"
                  >
                    Book a Consultation
                  </Button>
                </Link>
                <Link href="/webinar-registration">
                  <Button 
                    variant="outline" 
                    size="lg" 
                    className="border-2 border-white text-white hover:bg-white hover:text-primary"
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
  );
}
