import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { useTranslation } from 'react-i18next';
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
  Target,
  Quote,
  Zap,
  Eye,
  HandHeart,
  Lightbulb,
  Infinity,
  Crown,
  Gift
} from "lucide-react";

import _61AfwCaSXfL__SY466_ from "@assets/61AfwCaSXfL._SY466_.jpg";
import whatsappImage from "@assets/WhatsApp Image 2025-07-30 at 8.58.16 AM_1753947603288-C224xjkw_1756930719759.jpeg";

export default function About() {
  const { t } = useTranslation();
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-orange-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 py-3">
      {/* Enhanced Floating Spheres Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        {/* Large floating spheres */}
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-gradient-to-br from-rose-200/30 to-pink-300/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/4 -right-32 w-80 h-80 bg-gradient-to-bl from-orange-200/25 to-rose-300/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute -bottom-32 left-1/3 w-72 h-72 bg-gradient-to-tr from-pink-200/30 to-orange-200/25 rounded-full blur-3xl animate-pulse delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-rose-100/20 to-pink-200/15 rounded-full blur-3xl animate-pulse delay-3000"></div>
        <div className="absolute bottom-1/4 right-1/4 w-56 h-56 bg-gradient-to-tl from-orange-300/20 to-rose-200/25 rounded-full blur-3xl animate-pulse delay-4000"></div>
        
        {/* Additional floating spheres - light transparency */}
        <div className="absolute top-10 left-1/4 w-32 h-32 bg-gradient-to-r from-rose-300/15 to-pink-200/10 rounded-full blur-2xl animate-pulse delay-500"></div>
        <div className="absolute top-1/3 right-1/3 w-40 h-40 bg-gradient-to-bl from-orange-300/12 to-rose-200/8 rounded-full blur-2xl animate-pulse delay-1500"></div>
        <div className="absolute bottom-1/3 left-1/5 w-24 h-24 bg-gradient-to-tr from-pink-400/18 to-orange-300/12 rounded-full blur-xl animate-pulse delay-2500"></div>
        <div className="absolute top-2/3 right-1/5 w-36 h-36 bg-gradient-to-r from-rose-200/14 to-pink-300/10 rounded-full blur-2xl animate-pulse delay-3500"></div>
        <div className="absolute bottom-1/5 center w-28 h-28 bg-gradient-to-tl from-orange-200/16 to-rose-300/12 rounded-full blur-xl animate-pulse delay-4500"></div>
        
        {/* Small floating spheres for extra depth */}
        <div className="absolute top-1/5 left-2/3 w-16 h-16 bg-gradient-to-br from-rose-400/20 to-pink-300/15 rounded-full blur-lg animate-pulse delay-1200"></div>
        <div className="absolute top-3/4 left-1/2 w-20 h-20 bg-gradient-to-bl from-orange-400/18 to-rose-300/12 rounded-full blur-lg animate-pulse delay-2800"></div>
        <div className="absolute bottom-2/3 right-2/3 w-18 h-18 bg-gradient-to-tr from-pink-300/16 to-orange-200/14 rounded-full blur-lg animate-pulse delay-3800"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        
        {/* Creative Hero Section - Like Landing Page */}
        <section className="min-h-screen flex items-center justify-center py-20 mb-16">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            
            {/* Hero Header */}
            <div className="text-center mb-16">
              <div className="inline-block mb-6">
                <Badge className="px-6 py-2 bg-gradient-to-r from-rose-100 to-orange-100 text-slate-700 border border-rose-200 text-lg font-semibold">
                  {t('about.hero.badge')}
                </Badge>
              </div>
              <h1 className="text-6xl lg:text-7xl font-bold mb-8 leading-tight">
                <span className="bg-gradient-to-r from-rose-600 via-pink-600 to-orange-600 bg-clip-text text-transparent">
                  {t('about.hero.title')}
                </span>
              </h1>
              <p className="text-2xl text-slate-600 mb-8 max-w-3xl mx-auto leading-relaxed">
                {t('about.hero.description')}
              </p>
            </div>

            {/* Large Profile Section - Like Landing Page */}
            <div className="flex justify-center mb-16">
              <div className="glass-card rounded-3xl p-12 text-center group hover:scale-105 transition-all duration-500 max-w-4xl">
                <div className="relative mb-8">
                  <div className="absolute -inset-8 bg-gradient-to-r from-rose-500 via-pink-500 to-orange-500 rounded-full opacity-20 group-hover:opacity-30 transition-opacity duration-500 blur-2xl"></div>
                  <div className="relative">
                    <img 
                      src={whatsappImage} 
                      alt="Tushar Mehta - Life Coach and Healer" 
                      className="w-80 h-80 mx-auto rounded-full object-cover border-8 border-white/50 shadow-2xl"
                      data-testid="about-profile-image"
                    />
                  </div>
                </div>
                
                <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-rose-600 to-orange-600 bg-clip-text text-transparent">
                  {t('about.hero.founder')}
                </h2>
                <div className="space-y-4 mb-8">
                  <p className="text-xl font-semibold text-slate-700">{t('about.hero.roles')}</p>
                  <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
                    {t('about.hero.intro')}
                  </p>
                </div>
                
                {/* Signature Quote */}
                <div className="glass-card rounded-2xl p-8 mb-8 bg-gradient-to-r from-rose-50 to-orange-50 border border-rose-200">
                  <Quote className="h-12 w-12 text-rose-500 mx-auto mb-4" />
                  <p className="text-2xl italic font-medium bg-gradient-to-r from-rose-600 to-orange-600 bg-clip-text text-transparent">
                    "{t('about.hero.quote')}"
                  </p>
                </div>
                
                {/* Credentials */}
                <div className="flex flex-wrap justify-center gap-3">
                  {t('about.hero.credentials', { returnObjects: true }).map((credential, index) => (
                    <span key={index} className="px-4 py-2 bg-gradient-to-r from-rose-100 to-orange-100 text-sm font-medium text-slate-700 rounded-full border border-rose-200">
                      {credential}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Journey & Philosophy Section */}
        <section className="py-20 mb-16">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-rose-600 via-pink-600 to-orange-600 bg-clip-text text-transparent">
              {t('about.journey.title')}
            </h2>
            <p className="text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed">
              {t('about.journey.description')}
            </p>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="glass-card rounded-3xl p-12 bg-gradient-to-r from-rose-50 via-pink-50 to-orange-50 border border-rose-200 mb-12">
              <div className="text-center mb-8">
                <Heart className="h-16 w-16 text-rose-500 mx-auto mb-6" />
                <h3 className="text-3xl font-bold mb-6 bg-gradient-to-r from-rose-600 to-orange-600 bg-clip-text text-transparent">
                  {t('about.journey.subtitle')}
                </h3>
              </div>
              
              <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
                <p>
                  {t('about.journey.content1')}
                </p>
                
                <p>
                  {t('about.journey.content2')}
                </p>
                
                <p>
                  {t('about.journey.content3')}
                </p>
              </div>

              {/* Core Principles */}
              <div className="mt-12 grid md:grid-cols-2 gap-8">
                {[
                  {
                    icon: Sparkles,
                    title: t('about.journey.principles.title1'),
                    description: t('about.journey.principles.desc1')
                  },
                  {
                    icon: Heart,
                    title: t('about.journey.principles.title2'),
                    description: t('about.journey.principles.desc2')
                  },
                  {
                    icon: Target,
                    title: t('about.journey.principles.title3'),
                    description: t('about.journey.principles.desc3')
                  },
                  {
                    icon: Brain,
                    title: t('about.journey.principles.title4'),
                    description: t('about.journey.principles.desc4')
                  }
                ].map((principle, index) => (
                  <div key={index} className="flex items-start gap-4 p-6 bg-white/50 rounded-2xl border border-rose-100">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-rose-500 to-orange-500 flex items-center justify-center flex-shrink-0">
                      <principle.icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 mb-2">{principle.title}</h4>
                      <p className="text-sm text-slate-600">{principle.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Professional Expertise Section */}
        <section className="py-20 mb-16">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-rose-600 via-pink-600 to-orange-600 bg-clip-text text-transparent">
              {t('about.expertise.title')}
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              {t('about.expertise.description')}
            </p>
          </div>

          {/* Signature Offerings */}
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: BookOpen,
                title: t('about.expertise.services.life_report.title'),
                subtitle: t('about.expertise.services.life_report.subtitle'),
                description: t('about.expertise.services.life_report.description'),
                color: "from-rose-500 to-pink-500",
                bgColor: "from-rose-50 to-pink-50"
              },
              {
                icon: Zap,
                title: t('about.expertise.services.chakra_healing.title'),
                subtitle: t('about.expertise.services.chakra_healing.subtitle'),
                description: t('about.expertise.services.chakra_healing.description'),
                color: "from-pink-500 to-orange-500",
                bgColor: "from-pink-50 to-orange-50"
              },
              {
                icon: Heart,
                title: t('about.expertise.services.life_coaching.title'),
                subtitle: t('about.expertise.services.life_coaching.subtitle'),
                description: t('about.expertise.services.life_coaching.description'),
                color: "from-orange-500 to-rose-500",
                bgColor: "from-orange-50 to-rose-50"
              }
            ].map((service, index) => (
              <div key={index} className={`glass-card rounded-3xl p-8 text-center group hover:scale-105 transition-all duration-500 bg-gradient-to-br ${service.bgColor} border border-white/30`}>
                <div className={`w-20 h-20 rounded-2xl bg-gradient-to-r ${service.color} flex items-center justify-center mx-auto mb-6 shadow-lg`}>
                  <service.icon className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-2 text-slate-800">
                  {service.title}
                </h3>
                <p className={`text-sm font-semibold bg-gradient-to-r ${service.color} bg-clip-text text-transparent mb-4`}>
                  {service.subtitle}
                </p>
                <p className="text-slate-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>

          {/* Happinez Within Philosophy */}
          <div className="glass-card rounded-3xl p-12 text-center bg-gradient-to-r from-rose-50 via-pink-50 to-orange-50 border border-rose-200 max-w-4xl mx-auto mt-16">
            <Sparkles className="h-16 w-16 text-rose-500 mx-auto mb-6" />
            <h3 className="text-3xl font-bold mb-6 bg-gradient-to-r from-rose-600 to-orange-600 bg-clip-text text-transparent">
              {t('about.expertise.philosophy.title')}
            </h3>
            <p className="text-lg text-slate-600 leading-relaxed mb-8">
              {t('about.expertise.philosophy.description')}
            </p>
            <div className="glass-card rounded-2xl p-6 bg-gradient-to-r from-rose-100 to-orange-100 border border-rose-200">
              <p className="text-lg italic font-medium text-slate-700">
                "{t('about.expertise.philosophy.quote')}"
              </p>
            </div>
          </div>
        </section>


        {/* Published Works - Creative Layout */}
        <section className="py-20 mb-16">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-rose-600 via-pink-600 to-orange-600 bg-clip-text text-transparent">
              {t('about.books.title')}
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              {t('about.books.description')}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Book 1 */}
            <div className="glass-card rounded-3xl p-10 group hover:scale-105 transition-all duration-500 bg-gradient-to-br from-rose-50 to-pink-50 border border-rose-200">
              <div className="text-center mb-8">
                <div className="relative mb-6">
                  <div className="absolute -inset-4 bg-gradient-to-r from-rose-500 to-pink-500 rounded-2xl opacity-20 group-hover:opacity-30 transition-opacity duration-500 blur-lg"></div>
                  <img 
                    src="https://happinezwithin.com/assets/ChatGPT%20Image%20Jul%2031_%202025_%2011_05_43%20AM_1753940507199-CWi7jr0s.png"
                    alt="Echoes of Being Understood"
                    className="relative w-40 h-52 mx-auto rounded-2xl shadow-2xl object-cover border-4 border-white/50"
                  />
                </div>
                <h3 className="text-2xl font-bold mb-2 bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
                  {t('about.books.book1.title')}
                </h3>
                <p className="text-lg font-semibold text-slate-700 mb-4">{t('about.books.book1.subtitle')}</p>
                <Badge className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-sm font-medium">
                  {t('about.books.book1.available')}
                </Badge>
              </div>
              <p className="text-slate-600 leading-relaxed mb-8 text-center">
                {t('about.books.book1.description')}
              </p>
              <div className="text-center space-x-4">
                <Button className="bg-gradient-to-r from-rose-500 to-pink-500 text-white px-6 py-3 rounded-full hover:shadow-lg transition-all duration-300">
                  {t('about.books.book1.buy_amazon')}
                </Button>
                <Button variant="outline" className="border-2 border-rose-300 text-slate-700 px-6 py-3 rounded-full hover:bg-rose-50 transition-all duration-300">
                  {t('about.books.book1.buy_flipkart')}
                </Button>
              </div>
            </div>

            {/* Book 2 */}
            <div className="glass-card rounded-3xl p-10 group hover:scale-105 transition-all duration-500 bg-gradient-to-br from-pink-50 to-orange-50 border border-orange-200">
              <div className="text-center mb-8">
                <div className="relative mb-6">
                  <div className="absolute -inset-4 bg-gradient-to-r from-pink-500 to-orange-500 rounded-2xl opacity-20 group-hover:opacity-30 transition-opacity duration-500 blur-lg"></div>
                  <img 
                    src={_61AfwCaSXfL__SY466_}
                    alt="Somebody Understands Me"
                    className="relative w-40 h-52 mx-auto rounded-2xl shadow-2xl object-cover border-4 border-white/50"
                  />
                </div>
                <h3 className="text-2xl font-bold mb-2 bg-gradient-to-r from-pink-600 to-orange-600 bg-clip-text text-transparent">
                  {t('about.books.book2.title')}
                </h3>
                <p className="text-lg font-semibold text-slate-700 mb-4">{t('about.books.book2.subtitle')}</p>
                <Badge className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-sm font-medium">
                  {t('about.books.book2.available')}
                </Badge>
              </div>
              <p className="text-slate-600 leading-relaxed mb-8 text-center">
                {t('about.books.book2.description')}
              </p>
              <div className="text-center">
                <a href="https://www.amazon.com/dp/1965413935" target="_blank" rel="noopener noreferrer">
                  <Button className="bg-gradient-to-r from-pink-500 to-orange-500 text-white px-8 py-3 rounded-full hover:shadow-lg transition-all duration-300">
                    📚 Get on Amazon
                  </Button>
                </a>
              </div>
              
              {/* Gujarati Edition Info */}
              <div className="mt-6 glass-card rounded-2xl p-4 bg-gradient-to-r from-orange-100 to-pink-100 border border-orange-200">
                <p className="text-sm font-semibold text-slate-700 mb-2">{t('about.books.book2.gujarati_note')}</p>
                <p className="text-sm text-slate-600">
                  <span className="font-medium">{t('about.books.book2.subtitle')}</span> - {t('about.books.book2.gujarati_desc')}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Who Benefits - Creative Layout Like Landing Page */}
        <section className="py-20 mb-16">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-rose-600 via-pink-600 to-orange-600 bg-clip-text text-transparent">
              Who Benefits from This Journey?
            </h2>
            <p className="text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed">
              Every soul seeking transformation, healing, and deeper understanding of themselves and their relationships
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: UserCheck,
                title: "Individual Seekers",
                subtitle: "Personal Transformation",
                description: "Find your authentic self, heal emotional wounds, and unlock your true potential through personalized guidance.",
                benefits: [
                  "Deep emotional healing & trauma release",
                  "Self-awareness & personal growth",
                  "Confidence building & self-esteem",
                  "Life purpose clarity & direction",
                  "Anxiety & stress management",
                  "Spiritual awakening & inner peace"
                ],
                color: "from-rose-500 to-pink-500",
                bgColor: "from-rose-50 to-pink-50"
              },
              {
                icon: Heart,
                title: "Couples & Partners",
                subtitle: "Relationship Harmony",
                description: "Transform your relationship dynamics, improve communication, and create lasting love connections.",
                benefits: [
                  "Communication skills & conflict resolution",
                  "Trust rebuilding & emotional intimacy",
                  "Marriage preparation & compatibility",
                  "Family planning & shared goals",
                  "Healing past relationship trauma",
                  "Creating lasting partnership harmony"
                ],
                color: "from-pink-500 to-orange-500",
                bgColor: "from-pink-50 to-orange-50"
              },
              {
                icon: Home,
                title: "Families & Parents",
                subtitle: "Harmonious Home Life",
                description: "Build stronger family bonds, resolve conflicts, and create a nurturing environment for all.",
                benefits: [
                  "Parenting wisdom & child development",
                  "Family conflict resolution",
                  "Intergenerational healing",
                  "Sibling harmony & understanding",
                  "Creating family traditions & values",
                  "Building emotional security at home"
                ],
                color: "from-orange-500 to-rose-500",
                bgColor: "from-orange-50 to-rose-50"
              },
              {
                icon: BookOpen,
                title: "Students & Youth",
                subtitle: "Life Direction Clarity",
                description: "Navigate academic pressures, career decisions, and personal growth with confidence and clarity.",
                benefits: [
                  "Academic stress management",
                  "Career guidance & goal setting",
                  "Study techniques & focus improvement",
                  "Social anxiety & peer relationships",
                  "Future planning & decision making",
                  "Building resilience & self-confidence"
                ],
                color: "from-rose-500 to-orange-500",
                bgColor: "from-rose-50 to-orange-50"
              },
              {
                icon: Users,
                title: "Working Professionals",
                subtitle: "Career & Life Balance",
                description: "Excel in your career while maintaining personal well-being and meaningful relationships.",
                benefits: [
                  "Work-life balance strategies",
                  "Leadership & communication skills",
                  "Workplace stress management",
                  "Career transition guidance",
                  "Professional relationship building",
                  "Burnout prevention & recovery"
                ],
                color: "from-pink-500 to-rose-500",
                bgColor: "from-pink-50 to-rose-50"
              },
              {
                icon: Sparkles,
                title: "Spiritual Seekers",
                subtitle: "Consciousness Expansion",
                description: "Deepen your spiritual practice, expand consciousness, and connect with your higher self.",
                benefits: [
                  "Spiritual practice guidance",
                  "Meditation & mindfulness training",
                  "Chakra healing & energy work",
                  "Consciousness expansion techniques",
                  "Inner wisdom & intuition development",
                  "Connection with divine essence"
                ],
                color: "from-orange-500 to-pink-500",
                bgColor: "from-orange-50 to-pink-50"
              }
            ].map((group, index) => (
              <div key={index} className={`glass-card rounded-3xl p-8 text-center group hover:scale-105 transition-all duration-500 bg-gradient-to-br ${group.bgColor} border border-white/30`}>
                <div className={`w-20 h-20 rounded-2xl bg-gradient-to-r ${group.color} flex items-center justify-center mx-auto mb-6 shadow-lg`}>
                  <group.icon className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-2 text-slate-800">
                  {group.title}
                </h3>
                <p className={`text-sm font-semibold bg-gradient-to-r ${group.color} bg-clip-text text-transparent mb-4`}>
                  {group.subtitle}
                </p>
                <p className="text-slate-600 mb-6 leading-relaxed">
                  {group.description}
                </p>
                <div className="space-y-3">
                  <h4 className="font-semibold text-slate-700 mb-3">How We Help:</h4>
                  {group.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-start gap-3 text-sm text-slate-600">
                      <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${group.color} flex-shrink-0 mt-2`}></div>
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Call to Action - Creative Section */}
        <section className="py-20">
          <div className="glass-card rounded-3xl p-16 text-center bg-gradient-to-r from-rose-50 via-pink-50 to-orange-50 border border-rose-200 max-w-5xl mx-auto">
            <Gift className="h-20 w-20 text-rose-500 mx-auto mb-8" />
            <h2 className="text-5xl font-bold mb-8 bg-gradient-to-r from-rose-600 via-pink-600 to-orange-600 bg-clip-text text-transparent">
              Begin Your Transformation Journey
            </h2>
            <p className="text-xl text-slate-600 leading-relaxed mb-12 max-w-3xl mx-auto">
              Every step we take is rooted in purpose—to serve, heal, and inspire. Your journey of self-discovery, healing, and authentic living starts with a single conversation.
            </p>
            
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="glass-card rounded-2xl p-8 bg-gradient-to-br from-rose-50 to-pink-50 border border-rose-200">
                <HandHeart className="h-12 w-12 text-rose-500 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-4 text-slate-800">Personal Consultation</h3>
                <p className="text-slate-600 mb-6">One-on-one guidance using the six-science methodology for your unique healing journey</p>
                <Link href="/personal-consultancy">
                  <Button className="bg-gradient-to-r from-rose-500 via-pink-500 to-orange-500 text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-300">
                    Book Your Session
                  </Button>
                </Link>
              </div>
              
              <div className="glass-card rounded-2xl p-8 bg-gradient-to-br from-orange-50 to-rose-50 border border-orange-200">
                <Sparkles className="h-12 w-12 text-orange-500 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-4 text-slate-800">Explore All Services</h3>
                <p className="text-slate-600 mb-6">Discover our comprehensive range of healing services, workshops, and transformation programs</p>
                <Link href="/services">
                  <Button variant="outline" className="border-2 border-rose-300 text-slate-700 px-8 py-3 rounded-full font-semibold hover:bg-rose-50 transition-all duration-300">
                    View Services
                  </Button>
                </Link>
              </div>
            </div>
            
            <div className="glass-card rounded-2xl p-6 bg-gradient-to-r from-rose-100 to-orange-100 border border-rose-200 max-w-2xl mx-auto">
              <Quote className="h-8 w-8 text-rose-600 mx-auto mb-4" />
              <p className="text-lg italic font-medium text-slate-700">
                "The path to healing begins with understanding, and understanding begins with love."
              </p>
              <p className="text-rose-600 font-semibold mt-2">— Tushar Mehta</p>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}