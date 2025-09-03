import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function About() {
  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        
        {/* Hero Section */}
        <section className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6 gradient-text" data-testid="about-hero-title">
            About Tushar Mehta
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Life & Relationship Coach, Founder of Happinez Within
          </p>
        </section>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
          <div className="space-y-6">
            <Card className="shadow-card">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-4 gradient-text">Compassionate Guide and Healer</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Tushar Mehta is a Life & Relationship Coach and the founder of Happinez Within, a heart-centered platform 
                  dedicated to healing, growth, and conscious relationships. Blending spiritual insight with practical tools, 
                  Tushar guides individuals, couples, families, students, and professionals to dissolve inner blocks, 
                  strengthen relationships, and live with clarity and purpose.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  With over 15 years of experience and having transformed more than 10,000 lives, Tushar brings a unique 
                  combination of ancient wisdom and modern therapeutic techniques to create lasting positive change.
                </p>
              </CardContent>
            </Card>
            
            <Card className="shadow-card">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-4 gradient-text">Unique Integrated Methodology</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  At the core of Tushar's work is a unique, integrated methodology that unites six transformative sciences—Aura 
                  Scanning, Chakra Analysis & Healing, Astrology, Palmistry, Face Reading, and NLP—into a single, coherent process. 
                  This synthesis culminates in the Full Life Report, a personalized blueprint that helps clients understand their 
                  energies, patterns, strengths, and blind spots.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-accent rounded-lg">
                    <div className="text-2xl mb-2">🌟</div>
                    <div className="text-sm font-semibold">Holistic</div>
                    <div className="text-sm">Healing</div>
                  </div>
                  <div className="text-center p-4 bg-accent rounded-lg">
                    <div className="text-2xl mb-2">🧘</div>
                    <div className="text-sm font-semibold">Spiritual</div>
                    <div className="text-sm">Growth</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          
          <div className="space-y-6">
            <img 
              src="https://happinezwithin.com/assets/WhatsApp%20Image%202025-07-30%20at%208.58.16%20AM_1753947603288-C224xjkw.jpeg" 
              alt="Tushar Mehta - Life & Relationship Coach" 
              className="w-full rounded-xl shadow-lg"
              data-testid="about-profile-image"
            />
            
            <Card className="shadow-card">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-4 gradient-text">Philosophy: Understanding Heals, Love Sustains</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Guided by the belief that understanding heals and love sustains, Tushar's coaching philosophy is both 
                  compassionate and disciplined. He listens deeply, reflects patterns without judgment, and translates 
                  complex spiritual concepts into easy, everyday practices—breathwork, intention setting, mindful communication, 
                  and subtle shifts in routine that create measurable change.
                </p>
              </CardContent>
            </Card>
            
            <Card className="shadow-card">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-4 gradient-text">Author & Speaker</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Beyond coaching, Tushar is the author of "Somebody Understands Me," soon to be released in Gujarati as 
                  "કોઈ તો સમજો મને (Koi To Samjo Mane)"—a collection of short stories exploring human connection, empathy, 
                  and the universal longing to be truly seen. The book reflects the same ethos he brings to his sessions: 
                  an insistence on kindness, self-verification, and conscious communication.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Signature Offerings */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12 gradient-text">Signature Offerings</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="shadow-card text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 gradient-bg rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-white text-2xl">📊</span>
                </div>
                <h3 className="text-xl font-bold mb-4">Full Life Report</h3>
                <p className="text-muted-foreground text-sm">
                  Integrated 6-science assessment with personalized action plan
                </p>
              </CardContent>
            </Card>
            
            <Card className="shadow-card text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 gradient-bg rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-white text-2xl">🔮</span>
                </div>
                <h3 className="text-xl font-bold mb-4">Chakra & Aura Healing</h3>
                <p className="text-muted-foreground text-sm">
                  Guided meditations and energy hygiene practices
                </p>
              </CardContent>
            </Card>
            
            <Card className="shadow-card text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 gradient-bg rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-white text-2xl">💫</span>
                </div>
                <h3 className="text-xl font-bold mb-4">Relationship & Life Coaching</h3>
                <p className="text-muted-foreground text-sm">
                  Clarity, communication, and alignment guidance
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Who I Work With */}
        <section className="mb-16">
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="shadow-card">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-6 text-primary">Who I Work With</h2>
                <div className="space-y-4">
                  {[
                    "Students & Young Adults",
                    "Parents & Families",
                    "Couples & Relationships",
                    "Working Professionals",
                    "Entrepreneurs",
                    "Retired Individuals"
                  ].map((group, index) => (
                    <div 
                      key={index} 
                      className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg"
                      data-testid={`work-with-${index}`}
                    >
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span className="font-medium">{group}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-6 text-secondary">Areas of Focus</h2>
                <div className="space-y-4">
                  {[
                    "Relationship harmony & communication",
                    "Student mentoring & career clarity",
                    "Emotional well-being & stress management",
                    "Professional life alignment",
                    "Energy healing & spiritual growth"
                  ].map((area, index) => (
                    <div 
                      key={index} 
                      className="flex items-center gap-3 p-3 hover:bg-muted/30 rounded-lg transition-colors"
                      data-testid={`focus-area-${index}`}
                    >
                      <div className="w-2 h-2 bg-secondary rounded-full"></div>
                      <span className="font-medium">{area}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* What Sets Tushar Apart */}
        <section className="mb-16">
          <Card className="shadow-soft bg-gradient-to-r from-primary/5 to-secondary/5">
            <CardContent className="p-8">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-4 gradient-text">What Sets Tushar Apart</h2>
              </div>
              
              <div className="max-w-4xl mx-auto text-center">
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  Tushar's ability to see the whole person—mind, energy, and environment—while offering precise, 
                  stepwise guidance that clients can apply immediately. Whether helping a couple rebuild trust, 
                  a student rediscover focus, or a professional navigate a tough transition, he meets people where 
                  they are and walks with them toward where they want to be.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                  His sessions are known for their warmth, clarity, and the quiet confidence they instill in clients.
                </p>
                
                <div className="bg-card p-6 rounded-xl shadow-lg inline-block">
                  <h3 className="text-xl font-bold mb-2">Approach & Ethics</h3>
                  <p className="text-muted-foreground">
                    Compassionate, confidential, and practical. Evidence-informed where applicable. 
                    No judgment; clear boundaries; client agency first.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Quote */}
        <section className="text-center mb-16">
          <Card className="shadow-soft gradient-bg text-white inline-block">
            <CardContent className="p-8">
              <div className="text-4xl mb-4">💫</div>
              <h2 className="text-2xl font-bold mb-4">"Heal within, relate with grace, and grow with purpose."</h2>
              <p className="opacity-80">- Tushar Mehta</p>
            </CardContent>
          </Card>
        </section>

        {/* CTA Section */}
        <section className="text-center">
          <Card className="shadow-soft">
            <CardContent className="p-8">
              <h2 className="text-3xl font-bold mb-6">Ready to Begin Your Journey?</h2>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Experience Tushar's compassionate guidance and begin your transformation today
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/personal-consultancy">
                  <Button 
                    size="lg" 
                    className="gradient-bg text-white"
                    data-testid="about-cta-consultation"
                  >
                    Book Personal Consultation
                  </Button>
                </Link>
                <Link href="/webinar-registration">
                  <Button 
                    variant="outline" 
                    size="lg"
                    data-testid="about-cta-webinar"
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
