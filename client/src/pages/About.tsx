import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { 
  Star, 
  Users, 
  Calendar, 
  Award, 
  BookOpen,
  Heart,
  Sparkles,
  UserCheck,
  Home,
  Brain,
  Target
} from "lucide-react";

import _61AfwCaSXfL__SY466_ from "@assets/61AfwCaSXfL._SY466_.jpg";

export default function About() {
  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        
        {/* Hero Section */}
        <section className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6 gradient-text" data-testid="about-hero-title">
            About Tushar Mehta
          </h1>
          <p className="text-2xl text-muted-foreground mb-4">
            Transforming Hearts, Healing Lives
          </p>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            A compassionate guide, mentor, and healer dedicated to helping people rediscover peace, love, and harmony within themselves and their relationships.
          </p>
          
          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-8 mt-12">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">10,000+</div>
              <div className="text-sm text-muted-foreground">Lives Transformed</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">15+</div>
              <div className="text-sm text-muted-foreground">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">500+</div>
              <div className="text-sm text-muted-foreground">Workshops Conducted</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">50+</div>
              <div className="text-sm text-muted-foreground">Corporate Programs</div>
            </div>
          </div>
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
            <div className="text-center">
              <img 
                src="https://happinezwithin.com/assets/ChatGPT%20Image%20Jul%2031_%202025_%2001_00_13%20PM_1753947298609-CgsfP7ak.png" 
                alt="Tushar Mehta - Life Coach and Healer" 
                className="w-full max-w-md mx-auto rounded-xl shadow-lg"
                data-testid="about-profile-image"
              />
              <div className="mt-4">
                <h3 className="text-xl font-bold">Tushar Mehta</h3>
                <p className="text-muted-foreground">Life Coach | Healer | Author</p>
                <p className="text-sm text-muted-foreground">Founder of Happinez Within</p>
              </div>
            </div>
            
            <Card className="shadow-card">
              <CardContent className="p-8">
                <blockquote className="text-center mb-6">
                  <p className="text-xl italic text-primary font-medium">"Understanding heals and love sustains."</p>
                </blockquote>
                <h2 className="text-2xl font-bold mb-4 gradient-text">A Journey of Healing and Transformation</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Guided by the belief that understanding heals and love sustains, Tushar's coaching philosophy is both 
                  compassionate and disciplined. He listens deeply, reflects patterns without judgment, and translates 
                  complex spiritual concepts into easy, everyday practices—breathwork, intention setting, mindful communication, 
                  journaling prompts, and subtle shifts in routine that create measurable change.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  His sessions are known for their warmth, clarity, and the quiet confidence they instill. Tushar's work spans relationship harmony (marital alignment, separation & reconciliation decisions, family dynamics), student mentoring (focus, habits, exam anxiety, career clarity), emotional well-being (anxiety, stress, grief, self-esteem), and professional life (employer–employee alignment, work culture, values-led leadership).
                </p>
              </CardContent>
            </Card>
            
            {/* Core Principles Card */}
            <Card className="shadow-card">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-4 gradient-text">Core Principles</h2>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Sparkles className="h-5 w-5 text-primary" />
                    <span className="text-muted-foreground">Every individual has the power to transform their life</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Heart className="h-5 w-5 text-primary" />
                    <span className="text-muted-foreground">Understanding begins with compassionate listening</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Target className="h-5 w-5 text-primary" />
                    <span className="text-muted-foreground">Holistic healing addresses mind, body, and spirit</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Brain className="h-5 w-5 text-primary" />
                    <span className="text-muted-foreground">Scientific methods combined with spiritual wisdom</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Our Services */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12 gradient-text">Our Services</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="shadow-card">
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h3 className="font-bold mb-2">Full Life Report</h3>
                    <p className="text-sm text-muted-foreground">
                      Based on six transformative sciences: Aura Scanning, Chakra Analysis, Astrology, Palmistry, Face Reading, and NLP
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h3 className="font-bold mb-2">Chakra Healing & Aura Cleansing</h3>
                    <p className="text-sm text-muted-foreground">
                      Through guided meditation
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h3 className="font-bold mb-2">Life & Relationship Coaching</h3>
                    <p className="text-sm text-muted-foreground">
                      For students, couples, parents, retired individuals, housewives, and professionals
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h3 className="font-bold mb-2">Emotional Healing</h3>
                    <p className="text-sm text-muted-foreground">
                      For stress, anxiety, overthinking, and trauma
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h3 className="font-bold mb-2">Self-Love & Self-Worth Coaching</h3>
                    <p className="text-sm text-muted-foreground">
                      Using NLP and inner healing techniques
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h3 className="font-bold mb-2">Career & Life Path Guidance</h3>
                    <p className="text-sm text-muted-foreground">
                      Aligned with your energy and astrological profile
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h3 className="font-bold mb-2">Conflict Resolution Sessions</h3>
                    <p className="text-sm text-muted-foreground">
                      For family, relationship, and workplace issues
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h3 className="font-bold mb-2">Energy Balancing Sessions</h3>
                    <p className="text-sm text-muted-foreground">
                      To improve focus, emotional stability, and overall wellbeing
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h3 className="font-bold mb-2">Spiritual Growth & Mindset Transformation</h3>
                    <p className="text-sm text-muted-foreground">
                      Through practical and intuitive guidance
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Books Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12 gradient-text">Inspirational Books</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="shadow-card">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <img 
                    src="https://happinezwithin.com/assets/ChatGPT%20Image%20Jul%2031_%202025_%2011_05_43%20AM_1753940507199-CWi7jr0s.png"
                    alt="Echoes of Being Understood - Inner Voice of Heart"
                    className="w-20 h-28 object-cover rounded-lg shadow-md"
                  />
                  <div>
                    <h3 className="text-xl font-bold mb-2">Echoes of Being Understood</h3>
                    <p className="text-sm text-muted-foreground mb-2">Inner Voice of Heart</p>
                    <Badge className="bg-green-100 text-green-700">Available Now</Badge>
                  </div>
                </div>
                <p className="text-muted-foreground mb-4">
                  "More than a book—it's a mirror for the heart"
                </p>
                <p className="text-sm text-muted-foreground mb-6">
                  Real-life lessons on love, empathy, and the transformative power of truly being heard and understood. 
                  This profound work guides readers toward deeper self-awareness and meaningful connections.
                </p>
                <div className="flex gap-3">
                  <Button variant="outline" size="sm" className="text-xs">Buy on Amazon</Button>
                </div>
                <p className="text-xs text-muted-foreground mt-2">Available in Paperback, Kindle & Digital</p>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <img 
                    src={_61AfwCaSXfL__SY466_}
                    alt="Somebody Understands Me - Inner Voice of Heart"
                    className="w-20 h-28 object-cover rounded-lg shadow-md"
                  />
                  <div>
                    <h3 className="text-xl font-bold mb-2">Somebody Understands Me</h3>
                    <p className="text-sm text-muted-foreground mb-2">Inner Voice of Heart</p>
                    <Badge className="bg-green-100 text-green-700">Available Now</Badge>
                  </div>
                </div>
                <p className="text-muted-foreground mb-4">
                  "Unveils the Power of Understanding in Relationships"
                </p>
                <p className="text-sm text-muted-foreground mb-6">
                  Somebody Understands Me is the result of seven years of research. A helpful guide to understand self and others with empathy. Real-life lessons on connection, empathy, and the transformative power of truly being heard and understood.
                </p>
                <div className="flex gap-3 mb-4">
                  <a 
                    href="https://www.amazon.com/dp/1965413935" 
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    <Button variant="outline" size="sm" className="text-xs">Buy on Amazon</Button>
                  </a>
                </div>
                <p className="text-xs text-muted-foreground">Available in Paperback, Kindle & Digital</p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Professional Certifications & Global Recognition */}
        <section className="mb-16">
          <Card className="shadow-soft bg-gradient-to-r from-primary/5 to-secondary/5">
            <CardContent className="p-8">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-4 gradient-text">Professional Certifications & Global Recognition</h2>
              </div>
              
              <div className="max-w-4xl mx-auto text-center">
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  ✨ Tushar Mehta is recognized and certified across multiple dimensions of holistic healing and personal growth. His credentials include certifications as a Relationship Coach, Professional Life Coach, and specialized training in Breathwork, Meditation (Yogic, Mantra & Chakra), Crystal Healing, Chakra Energy Healing, and Spiritual Counseling.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  He also holds a Diploma in Child Psychology and has completed advanced courses in authentic influence, sales mastery, and mind training techniques.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                  Beyond his certifications, Tushar has been honored with the prestigious Dr. A.P.J. Abdul Kalam "Bharatiya Ratna Samman" Global Award for his contribution to emotional well-being and family harmony.
                </p>
                
                <div className="bg-card p-6 rounded-xl shadow-lg inline-block">
                  <p className="text-lg font-medium text-primary mb-4">
                    These achievements reflect his deep commitment to continuous learning, spiritual wisdom, and bringing authentic, certified, and compassionate guidance to every individual he supports. ✨
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Moments that Mark the Beginning of a Transformational Journey */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12 gradient-text">
            Moments that Mark the Beginning of a Transformational Journey
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="shadow-card card-hover">
              <CardContent className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className="text-3xl">📚</div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Book Launches & Literary Contributions</h3>
                    <p className="text-muted-foreground text-sm">
                      Released Echoes of Being Understood and Gujarati edition કોઈ તો સમજો મને — exploring emotional healing and self-awareness.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card card-hover">
              <CardContent className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className="text-3xl">🎤</div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Podcast Appearances</h3>
                    <p className="text-muted-foreground text-sm">
                      Featured on Jalso Gujarati Podcast and other platforms to share insights on relationships, healing, and self-transformation.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card card-hover">
              <CardContent className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className="text-3xl">🎨</div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Content Creation & Awareness</h3>
                    <p className="text-muted-foreground text-sm">
                      Shared healing messages, emotional insights, and lifestyle wisdom through poems, blogs, and social media posts under the Happinez Within banner.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card card-hover">
              <CardContent className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className="text-3xl">🎓</div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Certification Milestones</h3>
                    <p className="text-muted-foreground text-sm">
                      Completed certified courses in Chakra Healing, Aura Scanning, NLP, and Relationship Coaching as foundational pillars for our offerings.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card card-hover">
              <CardContent className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className="text-3xl">🧘‍♂️</div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">One-on-One Healing Trials</h3>
                    <p className="text-muted-foreground text-sm">
                      Successfully conducted personalized healing sessions for select individuals using our six-science life report approach.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <div className="max-w-3xl mx-auto">
              <p className="text-lg text-muted-foreground mb-4">
                Every step we take is rooted in purpose—to serve, heal, and inspire.
              </p>
              <p className="text-muted-foreground">
                Stay tuned for upcoming workshops, group sessions, and community healing events.
              </p>
            </div>
          </div>
        </section>

        {/* Who Benefits Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12 gradient-text">Who Benefits from Tushar's Guidance?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="shadow-card text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="w-16 h-16 gradient-bg rounded-full flex items-center justify-center mx-auto mb-6">
                  <UserCheck className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-lg font-bold mb-3">Students & Professionals</h3>
                <p className="text-sm text-muted-foreground">
                  Academic stress management, career clarity, and personal development for students and working professionals.
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-card text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="w-16 h-16 gradient-bg rounded-full flex items-center justify-center mx-auto mb-6">
                  <Home className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-lg font-bold mb-3">Families & Parents</h3>
                <p className="text-sm text-muted-foreground">
                  Family harmony, parenting guidance, and creating deeper understanding between family members.
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-card text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="w-16 h-16 gradient-bg rounded-full flex items-center justify-center mx-auto mb-6">
                  <Heart className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-lg font-bold mb-3">Couples & Relationships</h3>
                <p className="text-sm text-muted-foreground">
                  Rebuilding trust, improving communication, and strengthening romantic and platonic relationships.
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-card text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="w-16 h-16 gradient-bg rounded-full flex items-center justify-center mx-auto mb-6">
                  <Sparkles className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-lg font-bold mb-3">Seekers & Elders</h3>
                <p className="text-sm text-muted-foreground">
                  Spiritual growth, inner peace, wisdom for life transitions, and finding deeper meaning and purpose.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* The Happinez Within Philosophy */}
        <section className="mb-16">
          <Card className="shadow-soft bg-gradient-to-r from-primary/5 to-secondary/5">
            <CardContent className="p-8">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-4 gradient-text">The Happinez Within Philosophy</h2>
              </div>
              
              <div className="max-w-4xl mx-auto text-center">
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  What sets Tushar apart is his unwavering belief that healing starts from within. He inspires clients to embrace their own power, build stronger relationships, and live with clarity and compassion.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                  Through this approach, countless individuals have transformed pain into peace, confusion into clarity, and longing into love.
                </p>
                
                <div className="bg-card p-6 rounded-xl shadow-lg inline-block">
                  <blockquote className="text-xl font-medium text-primary mb-4">
                    "When he is not coaching, writing, or designing healing programs, Tushar enjoys contemplative study, meaningful conversations, and curating practices that make inner work approachable for all ages—from kids to retired individuals."
                  </blockquote>
                  <p className="text-lg font-bold gradient-text">
                    His north star is simple: heal within, relate with grace, and grow with purpose.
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
              <h2 className="text-3xl font-bold mb-6">Ready to Begin Your Transformation?</h2>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Join thousands who have found peace, clarity, and happiness through Tushar's guidance. Your journey to inner transformation starts with a single step.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/webinar-registration">
                  <Button 
                    size="lg" 
                    className="gradient-bg text-white"
                    data-testid="about-cta-webinar"
                  >
                    Register for Free Webinar
                  </Button>
                </Link>
                <Link href="/personal-consultancy">
                  <Button 
                    variant="outline" 
                    size="lg"
                    data-testid="about-cta-consultation"
                  >
                    Contact Tushar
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
