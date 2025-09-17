import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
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
import { servicesApi } from "@/lib/api";
import { useTranslation } from "react-i18next";

export default function Services() {
  const { t } = useTranslation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Fetch services from backend
  const { data: servicesData = [], isLoading } = useQuery({
    queryKey: ["/api/services"],
    queryFn: () => servicesApi.getAll(),
  });

  // Icon mapping for Lucide icons
  const iconMap: Record<string, any> = {
    BarChart3,
    Leaf,
    Heart,
    Sparkles,
    Star,
    GraduationCap,
    Users2,
    Mic,
    Presentation,
    Building,
    ArrowRight,
    CheckCircle
  };

  // Transform backend data to match frontend format
  const services = servicesData.map((service: any, index: number) => ({
    ...service,
    icon: iconMap[service.iconName] || CheckCircle, // Fallback to CheckCircle if icon not found
    features: Array.isArray(service.features) ? service.features : []
  }));

  const benefits = [
    t('beneficiaries.benefits.0'),
    t('beneficiaries.benefits.1'),
    t('beneficiaries.benefits.2'),
    t('beneficiaries.benefits.3'),
    t('beneficiaries.benefits.4'),
    t('beneficiaries.benefits.5'),
    t('beneficiaries.benefits.6'),
    t('beneficiaries.benefits.7')
  ];

  const suitableFor = [
    t('beneficiaries.suitable_for.0'),
    t('beneficiaries.suitable_for.1'),
    t('beneficiaries.suitable_for.2'),
    t('beneficiaries.suitable_for.3'),
    t('beneficiaries.suitable_for.4'),
    t('beneficiaries.suitable_for.5'),
    t('beneficiaries.suitable_for.6')
  ];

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

      <div className="relative z-10 py-6">
        <div className="container mx-auto px-4">

          {/* Hero Section */}
          <section className="text-center mb-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 gradient-text font-railway" data-testid="services-hero-title">
              {t('services.title')}
            </h1>
            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 mb-6 max-w-4xl mx-auto leading-relaxed">
              {t('services.description')}
            </p>
            <div className="flex flex-wrap justify-center gap-3 mb-6">
              {[
                { key: "all", label: t('common.all_events') },
                { key: "coaching", label: t('services.categories.coaching') },
                { key: "healing", label: t('services.categories.healing') },
                { key: "analysis", label: t('services.categories.analysis') },
                { key: "speaking", label: t('services.categories.speaking') },
                { key: "meditation", label: t('services.categories.meditation') }
              ].map((category) => (
                <Button
                  key={category.key}
                  variant={category.key === "all" ? "default" : "outline"}
                  className={category.key === "all" 
                    ? "glass-card gradient-bg text-white border-0 px-8 py-3 text-lg font-semibold hover:scale-105 transition-all duration-300" 
                    : "glass-card border-white/20 hover:border-white/40 px-8 py-3 text-lg font-semibold hover:scale-105 transition-all duration-300"
                  }
                  data-testid={`filter-${category.key}`}
                >
                  {category.label}
                </Button>
              ))}
            </div>
          </section>

          {/* Services Grid */}
          <section className="mb-6">
            {isLoading ? (
              <div className="text-center py-12">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
                <p className="mt-4 text-slate-600">{t('common.loading')}</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
                {services.map((service: any, index: number) => (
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

                    <h3 className="text-2xl font-bold mb-4 text-slate-800 dark:text-slate-100 font-railway">
                      {service.title}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
                      {service.description}
                    </p>

                    <div className="mb-6">
                      <h4 className="font-semibold mb-4 text-slate-700 dark:text-slate-300">{t('services.features', 'Features')}:</h4>
                      <ul className="space-y-3">
                        {service.features.slice(0, 3).map((feature: string, idx: number) => (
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
                          {t('buttons.book_now')}
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
                ))}
              </div>
            )}
          </section>

          {/* Who Can Benefit Section */}
          <section className="mb-6">
            <div className="text-center mb-16">
                <h2 className="text-5xl md:text-6xl font-bold mb-6 gradient-text font-railway" data-testid="benefits-title">
                  {t('beneficiaries.title')}
                </h2>
                <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
                  {t('beneficiaries.description')}
                </p>
              </div>

            <div className="grid md:grid-cols-2 gap-12">
              <Card className="glass-card border-white/20 backdrop-blur-xl hover:scale-[1.02] transition-all duration-500">
                <CardContent className="p-10">
                  <h3 className="text-3xl font-bold mb-8 gradient-text font-railway">{t('beneficiaries.areas_title')}</h3>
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
                  <h3 className="text-3xl font-bold mb-8 gradient-text font-railway">{t('beneficiaries.suitable_title')}</h3>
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
                  <h2 className="text-5xl md:text-6xl font-bold mb-8 gradient-text font-railway">{t('approach.title')}</h2>
                  <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
                    {t('approach.description')}
                  </p>
                </div>

                <div className="grid md:grid-cols-3 gap-12">
                  <div className="text-center group">
                    <div className="w-20 h-20 glass-card gradient-bg rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                      <Heart className="h-10 w-10 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold mb-4 text-slate-800 dark:text-slate-100 font-railway">{t('approach.compassionate_care.title')}</h3>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                      {t('approach.compassionate_care.description')}
                    </p>
                  </div>

                  <div className="text-center group">
                    <div className="w-20 h-20 glass-card gradient-bg rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                      <Star className="h-10 w-10 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold mb-4 text-slate-800 dark:text-slate-100 font-railway">{t('approach.holistic_integration.title')}</h3>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                      {t('approach.holistic_integration.description')}
                    </p>
                  </div>

                  <div className="text-center group">
                    <div className="w-20 h-20 glass-card gradient-bg rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                      <CheckCircle className="h-10 w-10 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold mb-4 text-slate-800 dark:text-slate-100 font-railway">{t('approach.proven_results.title')}</h3>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                      {t('approach.proven_results.description')}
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
                <h2 className="text-4xl md:text-5xl font-bold mb-8 font-railway">{t('cta.title')}</h2>
                <p className="text-xl md:text-2xl mb-12 max-w-3xl mx-auto opacity-90 leading-relaxed">
                  {t('cta.description')}
                </p>
                <div className="flex flex-col sm:flex-row gap-6 justify-center">
                  <Link href="/personal-consultancy">
                    <Button 
                      size="lg" 
                      className="glass-card bg-white text-slate-800 hover:bg-slate-50 px-10 py-4 text-lg font-semibold hover:scale-105 transition-all duration-300"
                      data-testid="services-cta-consultation"
                    >
                      {t('cta.book_session')}
                    </Button>
                  </Link>
                  <Link href="/webinar-registration">
                    <Button 
                      variant="outline" 
                      size="lg" 
                      className="inline-flex items-center justify-center gap-2 whitespace-nowrap ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 bg-background h-11 rounded-md glass-card border-2 border-white/50 hover:bg-white hover:text-slate-800 px-10 py-4 text-lg font-semibold hover:scale-105 transition-all duration-300 text-[#0c0533]"
                      data-testid="services-cta-webinar"
                    >
                      {t('events.join_webinar')}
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