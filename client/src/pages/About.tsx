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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 py-3">
      <div className="container mx-auto px-4">
        
        {/* Hero Section with Profile */}
        <section className="mb-8">
          <div className="text-center mb-6">
            <h1 className="text-4xl font-bold mb-3 gradient-text" data-testid="about-hero-title">
              About Tushar Mehta
            </h1>
            <p className="text-xl text-muted-foreground mb-2">
              Transforming Hearts, Healing Lives
            </p>
          </div>
          
          {/* Integrated Hero Content */}
          <Card className="shadow-soft bg-gradient-to-r from-primary/5 to-secondary/5">
            <CardContent className="p-8">
              <div className="grid lg:grid-cols-3 gap-8 items-center">
                <div className="lg:col-span-2">
                  <h2 className="text-2xl font-bold mb-4 gradient-text">Compassionate Guide and Healer</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Tushar Mehta is a Life & Relationship Coach and the founder of Happinez Within, a heart-centered platform 
                    dedicated to healing, growth, and conscious relationships. Blending spiritual insight with practical tools, 
                    Tushar guides individuals, couples, families, students, and professionals to dissolve inner blocks, 
                    strengthen relationships, and live with clarity and purpose.
                  </p>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    With over 15 years of experience and having transformed more than 10,000 lives, Tushar brings a unique 
                    combination of ancient wisdom and modern therapeutic techniques to create lasting positive change.
                  </p>
                  <blockquote className="border-l-4 border-primary pl-4 py-2 bg-white/50 rounded-r-lg">
                    <p className="text-lg italic text-primary font-medium">"Understanding heals and love sustains."</p>
                  </blockquote>
                </div>
                
                <div className="text-center">
                  <img 
                    src="https://happinezwithin.com/assets/ChatGPT%20Image%20Jul%2031_%202025_%2001_00_13%20PM_1753947298609-CgsfP7ak.png" 
                    alt="Tushar Mehta - Life Coach and Healer" 
                    className="w-full max-w-xs mx-auto rounded-xl shadow-lg mb-4"
                    data-testid="about-profile-image"
                  />
                  <h3 className="text-xl font-bold">Tushar Mehta</h3>
                  <p className="text-muted-foreground">Life Coach | Healer | Author</p>
                  <p className="text-sm text-muted-foreground">Founder of Happinez Within</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Core Philosophy & Methodology */}
        <section className="mb-8">
          <div className="grid lg:grid-cols-2 gap-6">
            <Card className="shadow-card">
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold mb-4 gradient-text">Unique Integrated Methodology</h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  At the core of Tushar's work is a unique, integrated methodology that unites six transformative sciences—Aura 
                  Scanning, Chakra Analysis & Healing, Astrology, Palmistry, Face Reading, and NLP—into a single, coherent process. 
                  This synthesis culminates in the Full Life Report, a personalized blueprint that helps clients understand their 
                  energies, patterns, strengths, and blind spots.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-primary/10 rounded-lg">
                    <div className="text-2xl mb-2">🌟</div>
                    <div className="text-sm font-semibold">Holistic</div>
                    <div className="text-sm">Healing</div>
                  </div>
                  <div className="text-center p-4 bg-secondary/10 rounded-lg">
                    <div className="text-2xl mb-2">🧘</div>
                    <div className="text-sm font-semibold">Spiritual</div>
                    <div className="text-sm">Growth</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="shadow-card">
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold mb-4 gradient-text">Core Principles</h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Guided by the belief that understanding heals and love sustains, Tushar's coaching philosophy is both 
                  compassionate and disciplined. He listens deeply, reflects patterns without judgment, and translates 
                  complex spiritual concepts into easy, everyday practices.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Sparkles className="h-5 w-5 text-primary" />
                    <span className="text-sm text-muted-foreground">Every individual has the power to transform their life</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Heart className="h-5 w-5 text-primary" />
                    <span className="text-sm text-muted-foreground">Understanding begins with compassionate listening</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Target className="h-5 w-5 text-primary" />
                    <span className="text-sm text-muted-foreground">Holistic healing addresses mind, body, and spirit</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Brain className="h-5 w-5 text-primary" />
                    <span className="text-sm text-muted-foreground">Scientific methods combined with spiritual wisdom</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Professional Recognition */}
        <section className="mb-8">
          <Card className="shadow-soft bg-gradient-to-r from-purple/5 to-pink/5">
            <CardContent className="p-8">
              <div className="text-center mb-6">
                <h2 className="text-3xl font-bold mb-4 gradient-text">Professional Certifications & Global Recognition</h2>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    ✨ Tushar Mehta is recognized and certified across multiple dimensions of holistic healing and personal growth. His credentials include certifications as a Relationship Coach, Professional Life Coach, and specialized training in Breathwork, Meditation, Crystal Healing, Chakra Energy Healing, and Spiritual Counseling.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    He also holds a Diploma in Child Psychology and has completed advanced courses in authentic influence, sales mastery, and mind training techniques.
                  </p>
                </div>
                <div className="bg-card p-6 rounded-xl shadow-lg">
                  <div className="text-center">
                    <div className="w-16 h-16 gradient-bg rounded-full flex items-center justify-center mx-auto mb-4">
                      <Award className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-lg font-bold mb-2">Dr. A.P.J. Abdul Kalam</h3>
                    <p className="text-sm text-muted-foreground mb-2">"Bharatiya Ratna Samman" Global Award</p>
                    <Badge className="bg-primary/10 text-primary">Excellence in Emotional Well-being</Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>


        {/* Books Section */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-center mb-6 gradient-text">Inspirational Books</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="shadow-card">
              <CardContent className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <img 
                    src="https://happinezwithin.com/assets/ChatGPT%20Image%20Jul%2031_%202025_%2011_05_43%20AM_1753940507199-CWi7jr0s.png"
                    alt="Echoes of Being Understood - Inner Voice of Heart"
                    className="w-16 h-20 object-cover rounded-lg shadow-md flex-shrink-0"
                  />
                  <div className="flex-1">
                    <h3 className="text-lg font-bold mb-1">Echoes of Being Understood</h3>
                    <p className="text-sm text-muted-foreground mb-2">Inner Voice of Heart</p>
                    <Badge className="bg-green-100 text-green-700 text-xs">Available Now</Badge>
                    <p className="text-sm text-muted-foreground mt-3">
                      Real-life lessons on love, empathy, and the transformative power of truly being heard and understood.
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="text-xs">Buy on Amazon</Button>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardContent className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <img 
                    src={_61AfwCaSXfL__SY466_}
                    alt="Somebody Understands Me - Inner Voice of Heart"
                    className="w-16 h-20 object-cover rounded-lg shadow-md flex-shrink-0"
                  />
                  <div className="flex-1">
                    <h3 className="text-lg font-bold mb-1">Somebody Understands Me</h3>
                    <p className="text-sm text-muted-foreground mb-2">Inner Voice of Heart</p>
                    <Badge className="bg-green-100 text-green-700 text-xs">Available Now</Badge>
                    <p className="text-sm text-muted-foreground mt-3">
                      The result of seven years of research. A helpful guide to understand self and others with empathy.
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <a 
                    href="https://www.amazon.com/dp/1965413935" 
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    <Button variant="outline" size="sm" className="text-xs">Buy on Amazon</Button>
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Who Benefits & Journey Milestones */}
        <section className="mb-8">
          <div className="grid lg:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl font-bold mb-6 gradient-text">Who Benefits from Tushar's Guidance?</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  { icon: UserCheck, title: "Individuals", desc: "Personal growth & emotional healing" },
                  { icon: Heart, title: "Couples", desc: "Relationship harmony & communication" },
                  { icon: Home, title: "Families", desc: "Conflict resolution & understanding" },
                  { icon: BookOpen, title: "Students", desc: "Focus, clarity & life direction" },
                  { icon: Users, title: "Professionals", desc: "Career guidance & work-life balance" },
                  { icon: Sparkles, title: "Spiritual Seekers", desc: "Inner growth & consciousness" }
                ].map((item, index) => (
                  <Card key={index} className="shadow-card text-center hover:shadow-lg transition-shadow">
                    <CardContent className="p-4">
                      <div className="w-12 h-12 gradient-bg rounded-full flex items-center justify-center mx-auto mb-3">
                        <item.icon className="h-6 w-6 text-white" />
                      </div>
                      <h3 className="font-bold mb-2 text-sm">{item.title}</h3>
                      <p className="text-xs text-muted-foreground">{item.desc}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
            
            <div>
              <h2 className="text-2xl font-bold mb-6 gradient-text">Journey Milestones</h2>
              <div className="space-y-4">
                {[
                  { icon: "📚", title: "Book Launches & Literary Contributions", desc: "Released transformative works exploring emotional healing and self-awareness" },
                  { icon: "🎤", title: "Podcast Appearances", desc: "Featured on Jalso Gujarati Podcast sharing insights on relationships and healing" },
                  { icon: "🎨", title: "Content Creation & Awareness", desc: "Healing messages and wisdom through poems, blogs, and social media" },
                  { icon: "🎓", title: "Certification Milestones", desc: "Completed certified courses in Chakra Healing, Aura Scanning, NLP, and Coaching" },
                  { icon: "🧘‍♂️", title: "One-on-One Healing Trials", desc: "Successfully conducted personalized healing sessions using six-science approach" }
                ].map((milestone, index) => (
                  <Card key={index} className="shadow-card">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <div className="text-2xl">{milestone.icon}</div>
                        <div>
                          <h3 className="font-bold mb-1 text-sm">{milestone.title}</h3>
                          <p className="text-xs text-muted-foreground">{milestone.desc}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="text-center">
          <Card className="shadow-soft bg-gradient-to-r from-primary/10 to-secondary/10">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-4 gradient-text">Ready to Begin Your Transformation?</h2>
              <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
                Every step we take is rooted in purpose—to serve, heal, and inspire. 
                Start your journey of self-discovery and healing today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/personal-consultancy">
                  <Button className="gradient-bg text-white">Book Personal Consultation</Button>
                </Link>
                <Link href="/services">
                  <Button variant="outline">Explore All Services</Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </section>

      </div>
    </div>
  );
}