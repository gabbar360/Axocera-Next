import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Award, Target, Eye, Heart } from "@/components/icons"

const About = () => {
  const values = [
    {
      icon: Target,
      title: "Innovation",
      description: "Constantly pushing boundaries with cutting-edge designs and water-saving technology"
    },
    {
      icon: Award,
      title: "Quality",
      description: "Premium materials and rigorous testing ensure lasting durability"
    },
    {
      icon: Eye,
      title: "Design Excellence",
      description: "Blending aesthetics with functionality for beautiful, practical spaces"
    },
    {
      icon: Heart,
      title: "Customer First",
      description: "Dedicated support and service throughout your journey"
    }
  ]

  const timeline = [
    { year: "2016", event: "Company Founded", description: "Started with a vision to revolutionize bathroom spaces" },
    { year: "2018", event: "First Flagship Showroom", description: "Opened our first experience center in Mumbai" },
    { year: "2020", event: "Pan India Expansion", description: "Expanded to 15 cities across India" },
    { year: "2023", event: "Smart Sanitaryware Line", description: "Launched IoT-enabled bathroom solutions" },
  ]

  const certificates = [
    "ISO 9001:2015 Certified",
    "Water Efficiency Certified",
    "Green Building Approved",
    "Export Excellence Award 2023"
  ]

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Banner */}
      <section className="relative h-[400px] overflow-hidden">
        <img 
          src="/assets/hero-bathroom.jpg" 
          alt="About AIXO Cera" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-foreground/80"></div>
        <div className="relative section-container h-full flex items-center justify-center text-center">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-light tracking-wide mb-4 text-background">
              About AXO Cera
            </h1>
            <p className="text-xl text-background/90 font-light">
              Premium Bathware Since 2016
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-16">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="/assets/collection-luxury.jpg" 
                alt="Our showroom" 
                className="rounded-lg shadow-xl"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-light tracking-wide">Our Story</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed font-light">
                <p>
                  AXO Cera emerged from a vision to elevate the standard of bathware, blending timeless aesthetics with modern performance. Rooted in design principles that emphasize minimalism, sophistication, and precision engineering, we set out to create a premium brand that stands apart in quality and elegance.
                </p>
                <p>
                  Every product we craft reflects our commitment to bringing luxury and design excellence to the heart of everyday living. From beautifully crafted toilets to elegant basins and serene bathtubs, AXO Cera transforms daily routines into moments of quiet luxury.
                </p>
                <p>
                  Our dedication extends beyond aesthetics. We combine cutting-edge technology with water-efficient solutions, ensuring that comfort and sustainability go hand in hand. Each piece is designed with advanced hygiene features, durable materials, and effortless elegance.
                </p>
                <p className="font-medium text-foreground">
                  At AXO Cera, we believe your bathroom is your most personal space — and it deserves nothing less than perfection.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="relative py-16 overflow-hidden">
        <img src="/assets/section-quality.jpg" alt="Values" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-foreground/80"></div>
        <div className="relative section-container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-light tracking-wide mb-4 text-background">Our Core Values</h2>
            <p className="text-background/90 max-w-2xl mx-auto font-light">
              The principles that define excellence
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="text-center hover-lift bg-background/90 backdrop-blur">
                <CardContent className="p-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                    <value.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="relative py-16 overflow-hidden">
        <img src="/assets/hero-bathroom.jpg" alt="Journey" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-foreground/80"></div>
        <div className="relative section-container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-light tracking-wide mb-4 text-background">Our Journey</h2>
            <p className="text-background/90 font-light">Milestones that shaped our story</p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {timeline.map((item, index) => (
                <div key={index} className="flex gap-6 group">
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full bg-background text-foreground flex items-center justify-center font-bold text-sm shrink-0 group-hover:scale-110 transition-transform">
                      {item.year}
                    </div>
                    {index < timeline.length - 1 && (
                      <div className="w-0.5 h-full bg-background/40 mt-2"></div>
                    )}
                  </div>
                  <div className="pb-8 flex-1">
                    <h3 className="text-xl font-semibold mb-2 text-background">{item.event}</h3>
                    <p className="text-background/90">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Certificates & Achievements */}
      <section className="relative py-16 overflow-hidden">
        <img src="/assets/section-innovation.jpg" alt="Certificates" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-foreground/80"></div>
        <div className="relative section-container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-light tracking-wide mb-4 text-background">Certificates & Achievements</h2>
            <p className="text-background/90 font-light">Recognized for excellence and quality</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {certificates.map((cert, index) => (
              <Card key={index} className="hover-lift bg-background/90 backdrop-blur">
                <CardContent className="p-6 text-center">
                  <Award className="w-12 h-12 mx-auto mb-4 text-primary" />
                  <p className="font-medium">{cert}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

    </div>
  )
}

export default About