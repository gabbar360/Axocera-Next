import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, CheckCircle, Award, Globe, Droplet, Sparkles, Shield } from "@/components/icons"

const Home = () => {
  const products = [
    {
      title: "Toilets",
      description: "Our premium toilets blend seamless design with advanced hygiene — built for comfort, performance, and effortless elegance.",
      image: "/assets/collection-minimal.jpg",
      link: "/catalog",
      features: ["Rimless Technology", "Water Efficient", "Soft Close Seats"]
    },
    {
      title: "Basins",
      description: "AIXO basins aren't just about function — they're where your day begins, with beauty, calm, and a touch of elegance.",
      image: "/assets/collection-luxury.jpg",
      link: "/catalog",
      features: ["Premium Ceramic", "Multiple Sizes", "Designer Styles"]
    },
    {
      title: "Bathtubs",
      description: "Designed for the slow moments — where the world fades, and it's just you, the water, and a quiet kind of luxury.",
      image: "/assets/collection-smart.jpg",
      link: "/catalog",
      features: ["Freestanding Options", "Built-in Jets", "Luxury Materials"]
    }
  ]

  const features = [
    { 
      icon: Sparkles, 
      title: "Premium Design", 
      description: "Timeless aesthetics that elevate every space"
    },
    { 
      icon: Droplet, 
      title: "Water Efficient", 
      description: "Sustainable solutions for modern living"
    },
    { 
      icon: Shield, 
      title: "Built to Last", 
      description: "Superior quality and lasting durability"
    }
  ]

  const stats = [
    { value: "2016", label: "Established" },
    { value: "25+", label: "Countries" },
    { value: "10K+", label: "Happy Clients" },
    { value: "100+", label: "Products" }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section - Full Screen */}
      <section className="relative h-screen overflow-hidden flex items-center justify-center">
        <img 
          src="/assets/hero-bathroom.jpg" 
          alt="Luxury bathroom interior" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/60 via-foreground/50 to-foreground/70"></div>
        
        <div className="relative text-center space-y-8 px-4 max-w-5xl z-10">
          <div className="space-y-4 animate-fade-in">
            <p className="text-background/90 text-xs md:text-sm uppercase tracking-[0.4em] font-light">
              Premium Bathware Excellence Since 2016
            </p>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-light text-background leading-tight tracking-tight">
              Where Design Meets<br />Uncompromising Quality
            </h1>
          </div>
          
          <p className="text-lg md:text-xl lg:text-2xl text-background/90 max-w-3xl mx-auto font-light leading-relaxed animate-fade-in">
            AIXO Cera transforms bathrooms into sanctuaries of comfort and sophistication. 
            Experience premium collections crafted for those who appreciate excellence.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8 animate-fade-in">
            <Button 
              asChild 
              size="lg"
              variant="outline"
              className="bg-transparent border-2 border-background text-background hover:bg-background hover:text-foreground uppercase tracking-wider text-sm"
            >
              <Link href="/catalog">Explore Collections</Link>
            </Button>
            <Button 
              asChild 
              size="lg"
              className="bg-background text-foreground hover:bg-background/90 uppercase tracking-wider text-sm"
            >
              <Link href="/contact">Get in Touch</Link>
            </Button>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-16 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="text-center space-y-2">
                <p className="text-3xl md:text-4xl font-light text-background">{stat.value}</p>
                <p className="text-xs md:text-sm text-background/80 uppercase tracking-wider">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <img src="/assets/section-quality.jpg" alt="Features" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-foreground/80"></div>
        <div className="relative section-container">
          <div className="text-center mb-16">
            <p className="text-background/80 text-sm uppercase tracking-wider mb-4">Why Choose AIXO Cera</p>
            <h2 className="text-4xl md:text-5xl font-light tracking-wide text-background mb-6">
              Redefining Bathroom Excellence
            </h2>
            <p className="text-lg text-background/90 font-light max-w-2xl mx-auto">
              Every detail crafted with precision, every design born from innovation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {features.map((feature, index) => (
              <Card key={index} className="text-center hover-lift bg-background/90 backdrop-blur border-0">
                <CardContent className="p-8 space-y-4">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-2">
                    <feature.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-light tracking-wide">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground font-light leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-24 md:py-32 bg-background">
        <div className="section-container">
          <div className="text-center mb-16">
            <p className="text-muted-foreground text-sm uppercase tracking-wider mb-4">Premium Collections</p>
            <h2 className="text-4xl md:text-5xl font-light tracking-wide mb-6">
              Discover Our Range
            </h2>
            <p className="text-lg text-muted-foreground font-light max-w-2xl mx-auto">
              Thoughtfully designed collections that blend form, function, and timeless beauty
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {products.map((product, index) => (
              <Link
                key={index}
                href={product.link}
                className="group"
              >
                <Card className="overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 h-full">
                  <div className="aspect-[3/4] overflow-hidden relative">
                    <img 
                      src={product.image} 
                      alt={product.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  </div>
                  <CardContent className="p-8 space-y-4">
                    <h3 className="text-2xl font-light tracking-wide">{product.title}</h3>
                    <p className="text-muted-foreground leading-relaxed font-light">
                      {product.description}
                    </p>
                    <ul className="space-y-2 pt-2">
                      {product.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-sm text-muted-foreground">
                          <CheckCircle className="w-4 h-4 mr-2 text-primary shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <span className="inline-flex items-center text-sm font-medium uppercase tracking-wider group-hover:translate-x-2 transition-transform pt-4 text-primary">
                      View Collection <ArrowRight className="ml-2 w-4 h-4" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 bg-background">
        <div className="section-container text-center space-y-8 max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-light tracking-wide">
            Ready to Transform Your Space?
          </h2>
          <p className="text-xl text-muted-foreground font-light leading-relaxed">
            Discover how AIXO Cera can elevate your bathroom into a space of luxury and comfort
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button asChild size="lg" className="uppercase tracking-wider">
              <Link href="/catalog">View Catalog</Link>
            </Button>
            {/* <Button asChild size="lg" variant="outline" className="uppercase tracking-wider">
              <Link href="/products">Browse Products</Link>
            </Button> */}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home