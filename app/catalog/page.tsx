"use client"

import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { 
  Search, 
  Filter, 
  Download, 
  Eye, 
  Star, 
  Calendar, 
  FileText, 
  Sparkles,
  Grid3X3,
  List,
  ArrowUpDown,
  ChevronDown
} from "lucide-react"

const Catalog = () => {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [viewMode, setViewMode] = useState("grid")
  const [sortBy, setSortBy] = useState("newest")

  const catalogs = [
    {
      id: 1,
      title: "Premium Collection 2024",
      description: "Complete range of luxury bathware featuring cutting-edge designs and premium materials",
      image: "/assets/collection-luxury.jpg",
      pages: 48,
      size: "12 MB",
      category: "luxury",
      date: "2024-01-15",
      featured: true,
      downloads: 2847,
      rating: 4.9,
      tags: ["Premium", "Luxury", "2024", "Complete"]
    },
    {
      id: 2,
      title: "Smart Bathroom Solutions",
      description: "IoT-enabled bathroom products with intelligent features and modern connectivity",
      image: "/assets/collection-smart.jpg",
      pages: 24,
      size: "8 MB",
      category: "smart",
      date: "2024-02-10",
      featured: false,
      downloads: 1923,
      rating: 4.7,
      tags: ["Smart", "IoT", "Technology", "Modern"]
    },
    {
      id: 3,
      title: "Minimal Design Series",
      description: "Clean lines and modern aesthetics for contemporary bathroom spaces",
      image: "/assets/collection-minimal.jpg",
      pages: 32,
      size: "10 MB",
      category: "minimal",
      date: "2024-01-28",
      featured: true,
      downloads: 3156,
      rating: 4.8,
      tags: ["Minimal", "Clean", "Contemporary", "Design"]
    },
    {
      id: 4,
      title: "Classic Heritage Collection",
      description: "Timeless designs inspired by traditional craftsmanship and elegant aesthetics",
      image: "/assets/collection-luxury.jpg",
      pages: 56,
      size: "15 MB",
      category: "classic",
      date: "2023-12-20",
      featured: false,
      downloads: 1654,
      rating: 4.6,
      tags: ["Classic", "Heritage", "Traditional", "Elegant"]
    },
    {
      id: 5,
      title: "Eco-Friendly Solutions",
      description: "Sustainable bathroom products designed with environmental consciousness",
      image: "/assets/collection-smart.jpg",
      pages: 28,
      size: "9 MB",
      category: "eco",
      date: "2024-03-05",
      featured: true,
      downloads: 2234,
      rating: 4.9,
      tags: ["Eco", "Sustainable", "Green", "Environment"]
    },
    {
      id: 6,
      title: "Commercial Grade Series",
      description: "Heavy-duty bathroom solutions for commercial and hospitality applications",
      image: "/assets/collection-minimal.jpg",
      pages: 40,
      size: "11 MB",
      category: "commercial",
      date: "2024-02-22",
      featured: false,
      downloads: 987,
      rating: 4.5,
      tags: ["Commercial", "Heavy-duty", "Hospitality", "Professional"]
    }
  ]

  const categories = [
    { id: "all", name: "All Categories", count: catalogs.length },
    { id: "luxury", name: "Luxury", count: catalogs.filter(c => c.category === "luxury").length },
    { id: "smart", name: "Smart", count: catalogs.filter(c => c.category === "smart").length },
    { id: "minimal", name: "Minimal", count: catalogs.filter(c => c.category === "minimal").length },
    { id: "classic", name: "Classic", count: catalogs.filter(c => c.category === "classic").length },
    { id: "eco", name: "Eco-Friendly", count: catalogs.filter(c => c.category === "eco").length },
    { id: "commercial", name: "Commercial", count: catalogs.filter(c => c.category === "commercial").length }
  ]

  const filteredCatalogs = useMemo(() => {
    let filtered = catalogs.filter(catalog => {
      const matchesSearch = catalog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           catalog.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           catalog.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      const matchesCategory = selectedCategory === "all" || catalog.category === selectedCategory
      return matchesSearch && matchesCategory
    })

    // Sort catalogs
    switch (sortBy) {
      case "newest":
        filtered.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        break
      case "oldest":
        filtered.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
        break
      case "popular":
        filtered.sort((a, b) => b.downloads - a.downloads)
        break
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating)
        break
      case "name":
        filtered.sort((a, b) => a.title.localeCompare(b.title))
        break
    }

    return filtered
  }, [searchTerm, selectedCategory, sortBy, catalogs])

  const featuredCatalogs = catalogs.filter(catalog => catalog.featured)

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] sm:h-[70vh] overflow-hidden flex items-center justify-center">
        <img src="/assets/section-catalog.jpg" alt="Catalog" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/70 via-foreground/60 to-foreground/80"></div>
        <div className="relative text-center space-y-6 sm:space-y-8 px-4 sm:px-6 max-w-6xl z-10">
          <div className="space-y-3 sm:space-y-4 animate-fade-in">
            <p className="text-background/90 text-[10px] xs:text-xs sm:text-sm uppercase tracking-[0.2em] sm:tracking-[0.4em] font-light">
              Professional Product Catalogs
            </p>
            <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-light text-background leading-tight tracking-tight">
              Discover Our<br className="hidden xs:block" /><span className="xs:hidden"> </span>Complete Range
            </h1>
          </div>
          
          <p className="text-sm xs:text-base sm:text-lg md:text-xl lg:text-2xl text-background/90 max-w-4xl mx-auto font-light leading-relaxed animate-fade-in px-2">
            Explore comprehensive product catalogs featuring our latest collections, 
            technical specifications, and design inspirations.
          </p>
          
          <div className="flex flex-col xs:flex-row gap-3 sm:gap-4 justify-center pt-6 sm:pt-8 animate-fade-in px-4">
            <Button 
              size="lg"
              variant="outline"
              className="bg-transparent border-2 border-background text-background hover:bg-background hover:text-foreground uppercase tracking-wider text-xs sm:text-sm w-full xs:w-auto"
            >
              <Download className="mr-2 w-3 h-3 sm:w-4 sm:h-4" />
              Download All
            </Button>
            <Button 
              size="lg"
              className="bg-background text-foreground hover:bg-background/90 uppercase tracking-wider text-xs sm:text-sm w-full xs:w-auto"
            >
              <Eye className="mr-2 w-3 h-3 sm:w-4 sm:h-4" />
              Browse Online
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Catalogs */}
      <section className="py-12 sm:py-16 bg-muted/30">
        <div className="section-container">
          <div className="text-center mb-8 sm:mb-12">
            <div className="inline-flex items-center gap-2 text-primary mb-3 sm:mb-4">
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="text-xs sm:text-sm uppercase tracking-wider font-medium">Featured Collections</span>
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl font-light tracking-wide mb-3 sm:mb-4 px-4">
              Most Popular Downloads
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground font-light max-w-2xl mx-auto px-4">
              Our most downloaded and highly-rated catalog collections
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {featuredCatalogs.map((catalog, index) => (
              <Card key={catalog.id} className="group overflow-hidden hover:shadow-2xl transition-all duration-500 border-0 bg-background">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img 
                    src={catalog.image} 
                    alt={catalog.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-primary text-primary-foreground">
                      <Star className="w-3 h-3 mr-1" />
                      Featured
                    </Badge>
                  </div>
                  <div className="absolute top-4 right-4">
                    <Badge variant="secondary" className="bg-background/90 text-foreground">
                      {catalog.rating} Stars
                    </Badge>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-light tracking-wide mb-2">{catalog.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{catalog.description}</p>
                  
                  <div className="flex flex-wrap gap-1 mb-4">
                    {catalog.tags.slice(0, 3).map((tag, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex justify-between text-xs text-muted-foreground mb-4">
                    <span className="flex items-center gap-1">
                      <FileText className="w-3 h-3" />
                      {catalog.pages} pages
                    </span>
                    <span>{catalog.size}</span>
                    <span>{catalog.downloads.toLocaleString()} downloads</span>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button size="sm" className="flex-1">
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                    <Button size="sm" variant="outline">
                      <Eye className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="py-16">
        <div className="section-container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-light tracking-wide mb-4">
              All Product Catalogs
            </h2>
            <p className="text-muted-foreground font-light max-w-2xl mx-auto">
              Browse our complete collection of product catalogs and technical documentation
            </p>
          </div>

          {/* Search and Controls */}
          <div className="bg-muted/30 rounded-2xl p-4 sm:p-6 mb-6 sm:mb-8">
            <div className="flex flex-col gap-4">
              {/* Search */}
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search catalogs, tags, or descriptions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-background border-0 shadow-sm"
                />
              </div>

              {/* Category Filter */}
              <div className="flex gap-2 flex-wrap justify-center sm:justify-start">
                {categories.map((category) => (
                  <Button
                    key={category.id}
                    variant={selectedCategory === category.id ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(category.id)}
                    className="text-xs flex-shrink-0"
                  >
                    <span className="hidden xs:inline">{category.name}</span>
                    <span className="xs:hidden">{category.name.split(' ')[0]}</span>
                    <Badge variant="secondary" className="ml-1 sm:ml-2 text-xs">
                      {category.count}
                    </Badge>
                  </Button>
                ))}
              </div>

              {/* Sort and View Mode */}
              <div className="flex flex-col xs:flex-row gap-3 items-center justify-between">
                <select 
                  value={sortBy} 
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-2 border rounded-md bg-background text-sm w-full xs:w-auto min-w-[140px]"
                >
                  <option value="newest">Newest First</option>
                  <option value="oldest">Oldest First</option>
                  <option value="popular">Most Popular</option>
                  <option value="rating">Highest Rated</option>
                  <option value="name">Name A-Z</option>
                </select>

                {/* View Mode */}
                <div className="flex border rounded-lg overflow-hidden">
                  <Button
                    variant={viewMode === "grid" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("grid")}
                    className="rounded-none"
                  >
                    <Grid3X3 className="w-4 h-4" />
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("list")}
                    className="rounded-none"
                  >
                    <List className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Results Count */}
          <div className="flex justify-between items-center mb-6">
            <p className="text-muted-foreground">
              Showing {filteredCatalogs.length} of {catalogs.length} catalogs
            </p>
          </div>

          {/* Catalogs Grid/List */}
          {viewMode === "grid" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {filteredCatalogs.map((catalog) => (
                <Card key={catalog.id} className="group overflow-hidden hover:shadow-xl transition-all duration-500 border-0">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img 
                      src={catalog.image} 
                      alt={catalog.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    {catalog.featured && (
                      <div className="absolute top-4 left-4">
                        <Badge className="bg-primary text-primary-foreground">
                          <Star className="w-3 h-3 mr-1" />
                          Featured
                        </Badge>
                      </div>
                    )}
                    <div className="absolute top-4 right-4">
                      <Badge variant="secondary" className="bg-background/90 text-foreground">
                        {catalog.rating} Stars
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-4 sm:p-6">
                    <h3 className="text-lg sm:text-xl font-light tracking-wide mb-2">{catalog.title}</h3>
                    <p className="text-muted-foreground text-xs sm:text-sm mb-3 sm:mb-4 line-clamp-2">{catalog.description}</p>
                    
                    <div className="flex flex-wrap gap-1 mb-3 sm:mb-4">
                      {catalog.tags.slice(0, 3).map((tag, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <div className="grid grid-cols-3 gap-1 text-[10px] xs:text-xs text-muted-foreground mb-3 sm:mb-4">
                      <span className="flex items-center gap-1 justify-center">
                        <FileText className="w-3 h-3" />
                        <span className="hidden xs:inline">{catalog.pages} pages</span>
                        <span className="xs:hidden">{catalog.pages}p</span>
                      </span>
                      <span className="text-center">{catalog.size}</span>
                      <span className="text-center">
                        <span className="hidden xs:inline">{catalog.downloads.toLocaleString()} downloads</span>
                        <span className="xs:hidden">{(catalog.downloads/1000).toFixed(1)}k</span>
                      </span>
                    </div>
                    
                    <div className="flex gap-2">
                      <Button size="sm" className="flex-1 text-xs">
                        <Download className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                        <span className="hidden xs:inline">Download</span>
                        <span className="xs:hidden">Get</span>
                      </Button>
                      <Button size="sm" variant="outline">
                        <Eye className="w-3 h-3 sm:w-4 sm:h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredCatalogs.map((catalog) => (
                <Card key={catalog.id} className="group hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex gap-6">
                      <div className="relative w-32 h-24 overflow-hidden rounded-lg shrink-0">
                        <img 
                          src={catalog.image} 
                          alt={catalog.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="text-xl font-light tracking-wide">{catalog.title}</h3>
                          <div className="flex items-center gap-2 shrink-0">
                            {catalog.featured && (
                              <Badge className="bg-primary text-primary-foreground">
                                <Star className="w-3 h-3 mr-1" />
                                Featured
                              </Badge>
                            )}
                            <Badge variant="secondary">
                              {catalog.rating} Stars
                            </Badge>
                          </div>
                        </div>
                        <p className="text-muted-foreground text-sm mb-3">{catalog.description}</p>
                        
                        <div className="flex flex-wrap gap-1 mb-3">
                          {catalog.tags.map((tag, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <FileText className="w-3 h-3" />
                              {catalog.pages} pages
                            </span>
                            <span>{catalog.size}</span>
                            <span>{catalog.downloads.toLocaleString()} downloads</span>
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {new Date(catalog.date).toLocaleDateString()}
                            </span>
                          </div>
                          
                          <div className="flex gap-2">
                            <Button size="sm">
                              <Download className="w-4 h-4 mr-2" />
                              Download
                            </Button>
                            <Button size="sm" variant="outline">
                              <Eye className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* No Results */}
          {filteredCatalogs.length === 0 && (
            <div className="text-center py-16">
              <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-muted flex items-center justify-center">
                <Search className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-light mb-2">No catalogs found</h3>
              <p className="text-muted-foreground mb-6">
                Try adjusting your search terms or filters
              </p>
              <Button 
                variant="outline" 
                onClick={() => {
                  setSearchTerm("")
                  setSelectedCategory("all")
                }}
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-20 md:py-24 bg-muted/30">
        <div className="section-container text-center space-y-6 sm:space-y-8 max-w-4xl mx-auto">
          <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-light tracking-wide px-4">
            Need Custom Solutions?
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-muted-foreground font-light leading-relaxed px-4">
            Our team can create customized catalogs and product specifications tailored to your specific requirements
          </p>
          <div className="flex flex-col xs:flex-row gap-3 sm:gap-4 justify-center pt-4 px-4">
            <Button size="lg" className="uppercase tracking-wider w-full xs:w-auto text-xs sm:text-sm">
              Request Custom Catalog
            </Button>
            <Button size="lg" variant="outline" className="uppercase tracking-wider w-full xs:w-auto text-xs sm:text-sm">
              Contact Sales Team
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Catalog