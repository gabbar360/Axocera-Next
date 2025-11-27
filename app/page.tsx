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
      <section className="relative min-h-screen h-screen overflow-hidden flex items-center justify-center">
        <img 
          src="/assets/hero-bathroom.jpg" 
          alt="Luxury bathroom interior" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/60 via-foreground/50 to-foreground/70"></div>
        
        <div className="relative text-center space-y-6 sm:space-y-8 px-4 sm:px-6 max-w-6xl z-10">
          <div className="space-y-3 sm:space-y-4 animate-fade-in">
            <p className="text-background/90 text-[10px] xs:text-xs sm:text-sm uppercase tracking-[0.2em] sm:tracking-[0.4em] font-light">
              Premium Bathware Excellence Since 2016
            </p>
            <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-light text-background leading-tight tracking-tight">
              Where Design Meets<br className="hidden xs:block" /><span className="xs:hidden"> </span>Uncompromising Quality
            </h1>
          </div>
          
          <p className="text-sm xs:text-base sm:text-lg md:text-xl lg:text-2xl text-background/90 max-w-4xl mx-auto font-light leading-relaxed animate-fade-in px-2">
            AIXO Cera transforms bathrooms into sanctuaries of comfort and sophistication. 
            Experience premium collections crafted for those who appreciate excellence.
          </p>
          
          <div className="flex flex-col xs:flex-row gap-3 sm:gap-4 justify-center pt-6 sm:pt-8 animate-fade-in px-4">
            <Button 
              asChild 
              size="lg"
              variant="outline"
              className="bg-transparent border-2 border-background text-background hover:bg-background hover:text-foreground uppercase tracking-wider text-xs sm:text-sm w-full xs:w-auto"
            >
              <Link href="/catalog">Explore Collections</Link>
            </Button>
            <Button 
              asChild 
              size="lg"
              className="bg-background text-foreground hover:bg-background/90 uppercase tracking-wider text-xs sm:text-sm w-full xs:w-auto"
            >
              <Link href="/contact">Get in Touch</Link>
            </Button>
          </div>
          
          {/* Stats */}
          {/* <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 pt-12 sm:pt-16 max-w-5xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="text-center space-y-1 sm:space-y-2">
                <p className="text-2xl xs:text-3xl sm:text-4xl font-light text-background">{stat.value}</p>
                <p className="text-[10px] xs:text-xs sm:text-sm text-background/80 uppercase tracking-wider">{stat.label}</p>
              </div>
            ))}
          </div> */}
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-16 sm:py-20 md:py-24 lg:py-32 overflow-hidden">
        <img src="/assets/section-quality.jpg" alt="Features" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-foreground/80"></div>
        <div className="relative section-container">
          <div className="text-center mb-12 sm:mb-16">
            <p className="text-background/80 text-xs sm:text-sm uppercase tracking-wider mb-3 sm:mb-4">Why Choose AIXO Cera</p>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-light tracking-wide text-background mb-4 sm:mb-6 px-4">
              Redefining Bathroom Excellence
            </h2>
            <p className="text-base sm:text-lg text-background/90 font-light max-w-2xl mx-auto px-4">
              Every detail crafted with precision, every design born from innovation
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <Card key={index} className="text-center hover-lift bg-background/90 backdrop-blur border-0">
                <CardContent className="p-6 sm:p-8 space-y-3 sm:space-y-4">
                  <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-primary/10 text-primary mb-2">
                    <feature.icon className="w-6 h-6 sm:w-8 sm:h-8" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-light tracking-wide">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground font-light leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-16 sm:py-20 md:py-24 lg:py-32 bg-background">
        <div className="section-container">
          <div className="text-center mb-12 sm:mb-16">
            <p className="text-muted-foreground text-xs sm:text-sm uppercase tracking-wider mb-3 sm:mb-4">Premium Collections</p>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-light tracking-wide mb-4 sm:mb-6 px-4">
              Discover Our Range
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground font-light max-w-2xl mx-auto px-4">
              Thoughtfully designed collections that blend form, function, and timeless beauty
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-12">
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
                  <CardContent className="p-4 sm:p-6 lg:p-8 space-y-3 sm:space-y-4">
                    <h3 className="text-xl sm:text-2xl font-light tracking-wide">{product.title}</h3>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed font-light">
                      {product.description}
                    </p>
                    <ul className="space-y-2 pt-2">
                      {product.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-xs sm:text-sm text-muted-foreground">
                          <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 mr-2 text-primary shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <span className="inline-flex items-center text-xs sm:text-sm font-medium uppercase tracking-wider group-hover:translate-x-2 transition-transform pt-3 sm:pt-4 text-primary">
                      View Collection <ArrowRight className="ml-2 w-3 h-3 sm:w-4 sm:h-4" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-20 md:py-24 lg:py-32 bg-background">
        <div className="section-container text-center space-y-6 sm:space-y-8 max-w-4xl mx-auto">
          <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-light tracking-wide px-4">
            Ready to Transform Your Space?
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-muted-foreground font-light leading-relaxed px-4">
            Discover how AIXO Cera can elevate your bathroom into a space of luxury and comfort
          </p>
          <div className="flex flex-col xs:flex-row gap-3 sm:gap-4 justify-center pt-4 px-4">
            <Button asChild size="lg" className="uppercase tracking-wider w-full xs:w-auto">
              <Link href="/catalog">View Catalog</Link>
            </Button>
            {/* <Button asChild size="lg" variant="outline" className="uppercase tracking-wider w-full xs:w-auto">
              <Link href="/products">Browse Products</Link>
            </Button> */}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home