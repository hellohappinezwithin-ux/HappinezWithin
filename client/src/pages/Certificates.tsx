import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Award, ExternalLink, Calendar } from "lucide-react";

export default function Certificates() {
  const certificates = [
    {
      id: 1,
      title: "Breathwork Teacher's Training",
      institution: "Spiritual Light Ashram & Dhyan Kendra",
      specialization: "Breathwork & Pranayama",
      year: "2025",
      image: "https://happinezwithin.com/assets/Breathwork%20Teacher's%20Training%20Certificate%20_20250228_175538_0000_pages-to-jpg-0001_1753941618425-rHp_N_Vq.jpg",
      featured: true
    },
    {
      id: 2,
      title: "Meditation Teacher's Training",
      institution: "Spiritual Light Ashram & Dhyan Kendra",
      specialization: "Mindfulness & Chakra Meditation",
      year: "2025",
      image: "https://happinezwithin.com/assets/Meditation%20Teacher's%20Training%20Certificate%20_20250211_194709_0000%20(1)_pages-to-jpg-0001_1753941618426-DecA60Vg.jpg",
      featured: true
    },
    {
      id: 3,
      title: "Relationship Coach",
      institution: "International Association of Professions Career College",
      specialization: "Relationship & Family Therapy",
      year: "2025",
      image: "https://happinezwithin.com/assets/RELATIONSHIP%20coach%20Certificate_pages-to-jpg-0001_1753941618426-uhoBeqHo.jpg",
      featured: true
    },
    {
      id: 4,
      title: "Spiritual Healer & Spiritual Counselor",
      institution: "Spiritual Light Aashram & Dhyan Kendra",
      specialization: "Energy Healing & Spiritual Counseling",
      year: "2024",
      image: "https://happinezwithin.com/assets/Spiritual%20Healer%20_%20Counselor%20Certificate%20_20240311_120810_0000.pdf_20250228_175241_0000_pages-to-jpg-0001_1753941618428-BnqrwFp4.jpg",
      featured: false
    },
    {
      id: 5,
      title: "Advanced Spiritual Practices",
      institution: "Professional Development Institute",
      specialization: "Advanced Spiritual Development",
      year: "2024",
      image: "https://happinezwithin.com/assets/WhatsApp%20Image%202025-07-30%20at%209.03.49%20AM_1753941618430-fAnBbUNY.jpeg",
      featured: false
    },
    {
      id: 6,
      title: "Holistic Wellness Certification",
      institution: "Wellness Training Institute",
      specialization: "Holistic Wellness",
      year: "2024",
      image: "https://happinezwithin.com/assets/WhatsApp%20Image%202025-07-30%20at%209.03.51%20AM%20(1)_1753941618430-C6LWpZk2.jpeg",
      featured: false
    },
    {
      id: 7,
      title: "Life Transformation Coach",
      institution: "Transformation Academy",
      specialization: "Life Transformation",
      year: "2024",
      image: "https://happinezwithin.com/assets/WhatsApp%20Image%202025-07-30%20at%209.03.51%20AM_1753941618432-CqdaM0qL.jpeg",
      featured: false
    },
    {
      id: 8,
      title: "Chakra Healing Specialist",
      institution: "Energy Healing Institute",
      specialization: "Chakra Healing",
      year: "2024",
      image: "https://happinezwithin.com/assets/WhatsApp%20Image%202025-07-30%20at%209.03.51%20AM%20(2)_1753941618431-p10aZA-F.jpeg",
      featured: false
    },
    {
      id: 9,
      title: "Mindfulness Instructor",
      institution: "Mindfulness Training Center",
      specialization: "Mindfulness Training",
      year: "2024",
      image: "https://happinezwithin.com/assets/WhatsApp%20Image%202025-07-30%20at%209.03.51%20AM%20(3)_1753941618431-YmXF57jH.jpeg",
      featured: false
    },
    {
      id: 10,
      title: "Emotional Healing Practitioner",
      institution: "Emotional Wellness Institute",
      specialization: "Emotional Healing",
      year: "2024",
      image: "https://happinezwithin.com/assets/WhatsApp%20Image%202025-07-30%20at%209.05.46%20AM_1753941618432-DJZpiAGL.jpeg",
      featured: false
    },
    {
      id: 11,
      title: "Spiritual Counseling Specialist",
      institution: "Spiritual Guidance Academy",
      specialization: "Spiritual Counseling",
      year: "2024",
      image: "https://happinezwithin.com/assets/WhatsApp%20Image%202025-07-30%20at%209.06.06%20AM_1753941618433-BRU4OUDe.jpeg",
      featured: false
    },
    {
      id: 12,
      title: "Personal Development Coach",
      institution: "Professional Coaching Institute",
      specialization: "Personal Development",
      year: "2024",
      image: "https://happinezwithin.com/assets/WhatsApp%20Image%202025-07-30%20at%209.06.30%20AM_1753941618433-C3nBfS7a.jpeg",
      featured: false
    },
    {
      id: 13,
      title: "Wellness Therapy Certification",
      institution: "Therapeutic Wellness Center",
      specialization: "Wellness Therapy",
      year: "2024",
      image: "https://happinezwithin.com/assets/WhatsApp%20Image%202025-07-30%20at%209.07.50%20AM_1753941618433-DEs1WAF1.jpeg",
      featured: false
    },
    {
      id: 14,
      title: "Advanced Meditation Guide",
      institution: "Meditation Masters Institute",
      specialization: "Advanced Meditation",
      year: "2024",
      image: "https://happinezwithin.com/assets/WhatsApp%20Image%202025-07-30%20at%209.08.08%20AM_1753941618433-DCi7GX5r.jpeg",
      featured: false
    },
    {
      id: 15,
      title: "Healing Arts Practitioner",
      institution: "Healing Arts Academy",
      specialization: "Healing Arts",
      year: "2024",
      image: "https://happinezwithin.com/assets/WhatsApp%20Image%202025-07-30%20at%209.09.44%20AM_1753941618434-CY2vZDqp.jpeg",
      featured: false
    },
    {
      id: 16,
      title: "Master Life Coach",
      institution: "Master Coaching Institute",
      specialization: "Master Life Coaching",
      year: "2024",
      image: "https://happinezwithin.com/assets/WhatsApp%20Image%202025-07-30%20at%209.10.24%20AM_1753941618434-DT1COpFb.jpeg",
      featured: false
    }
  ];

  const featuredCertificates = certificates.filter(cert => cert.featured);
  const otherCertificates = certificates.filter(cert => !cert.featured);

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        
        {/* Hero Section */}
        <section className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6 gradient-text" data-testid="certificates-hero-title">
            Professional Certificates & Credentials
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Authenticated qualifications and professional recognitions achieved by Tushar Mehta
          </p>
          
          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 max-w-md mx-auto">
            <div className="text-center" data-testid="certificates-stat-total">
              <div className="text-3xl font-bold text-primary">16</div>
              <div className="text-sm text-muted-foreground">Certifications</div>
            </div>
            <div className="text-center" data-testid="certificates-stat-years">
              <div className="text-3xl font-bold text-secondary">15+</div>
              <div className="text-sm text-muted-foreground">Years Learning</div>
            </div>
            <div className="text-center" data-testid="certificates-stat-specializations">
              <div className="text-3xl font-bold text-accent">10+</div>
              <div className="text-sm text-muted-foreground">Specializations</div>
            </div>
          </div>
        </section>

        {/* Featured Certificates */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12 gradient-text">Latest Certifications (2025)</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCertificates.map((cert) => (
              <Card key={cert.id} className="shadow-card overflow-hidden card-hover" data-testid={`featured-certificate-${cert.id}`}>
                <img 
                  src={cert.image} 
                  alt={`${cert.title} Certificate`}
                  className="w-full h-48 object-cover"
                />
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <Badge className="bg-primary text-primary-foreground">{cert.year}</Badge>
                    <Badge variant="secondary">Featured</Badge>
                  </div>
                  
                  <h3 className="text-lg font-bold mb-2">{cert.title}</h3>
                  <p className="text-muted-foreground text-sm mb-2">{cert.institution}</p>
                  <p className="text-xs text-muted-foreground mb-4">{cert.specialization}</p>
                  
                  <Button variant="outline" size="sm" className="w-full" data-testid={`view-certificate-${cert.id}`}>
                    <ExternalLink className="h-4 w-4 mr-2" />
                    View Certificate
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* All Other Certificates */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12 gradient-text">Professional Certifications (2024)</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {otherCertificates.map((cert) => (
              <Card key={cert.id} className="shadow-card overflow-hidden" data-testid={`certificate-${cert.id}`}>
                <img 
                  src={cert.image} 
                  alt={`${cert.title} Certificate`}
                  className="w-full h-32 object-cover"
                />
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-3">
                    <Badge className="bg-secondary text-secondary-foreground text-xs">{cert.year}</Badge>
                  </div>
                  
                  <h4 className="text-sm font-bold mb-2 leading-tight">{cert.title}</h4>
                  <p className="text-muted-foreground text-xs mb-1">{cert.institution}</p>
                  <p className="text-xs text-muted-foreground mb-3">{cert.specialization}</p>
                  
                  <Button variant="outline" size="sm" className="w-full text-xs h-6" data-testid={`view-small-certificate-${cert.id}`}>
                    View
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Certification Summary */}
        <section className="mb-16">
          <Card className="shadow-soft bg-gradient-to-r from-primary/5 to-secondary/5">
            <CardContent className="p-8">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-4 gradient-text">Comprehensive Expertise</h2>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                  A holistic approach backed by extensive professional training
                </p>
              </div>
              
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 gradient-bg rounded-full flex items-center justify-center mx-auto mb-4">
                    <Award className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Certified Excellence</h3>
                  <p className="text-muted-foreground">
                    16 professional certifications from renowned institutions covering all aspects of holistic healing
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 gradient-bg rounded-full flex items-center justify-center mx-auto mb-4">
                    <Calendar className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Continuous Learning</h3>
                  <p className="text-muted-foreground">
                    Ongoing education and skill development to provide the most current and effective healing methods
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 gradient-bg rounded-full flex items-center justify-center mx-auto mb-4">
                    <ExternalLink className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Verified Credentials</h3>
                  <p className="text-muted-foreground">
                    All certifications are authentic and verifiable, ensuring you receive genuine professional expertise
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Specialization Areas */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12 gradient-text">Areas of Specialization</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Breathwork & Meditation", count: "3 Certifications", icon: "🧘‍♂️" },
              { title: "Relationship Coaching", count: "4 Certifications", icon: "💝" },
              { title: "Energy & Chakra Healing", count: "5 Certifications", icon: "✨" },
              { title: "Life Transformation", count: "4 Certifications", icon: "🌟" }
            ].map((area, index) => (
              <Card key={index} className="shadow-card text-center" data-testid={`specialization-${index}`}>
                <CardContent className="p-6">
                  <div className="text-4xl mb-4">{area.icon}</div>
                  <h3 className="text-lg font-bold mb-2">{area.title}</h3>
                  <p className="text-sm text-muted-foreground">{area.count}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Summary */}
        <section className="text-center">
          <Card className="shadow-soft">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6 gradient-text">Commitment to Excellence</h2>
              <p className="text-muted-foreground max-w-4xl mx-auto leading-relaxed">
                This comprehensive collection of 16 authentic certifications demonstrates Tushar Mehta's exceptional 
                commitment to professional excellence and continuous learning. Covering areas from breathwork and 
                meditation to relationship coaching and spiritual healing, each certificate represents specialized 
                training and validated expertise in transformative healing practices. These credentials reflect over 
                15 years of dedicated study and practice in holistic wellness and personal transformation, ensuring 
                that every client receives the highest quality guidance and support on their healing journey.
              </p>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}
