"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Search, Clock } from "lucide-react";

const Blog = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Posts");

  const blogPosts = [
    {
      title: "5 Tips for Modern Bathroom Design",
      slug: "modern-bathroom-design-tips",
      category: "Design Tips",
      excerpt: "Transform your bathroom into a spa-like retreat with these expert tips for creating a modern, functional space that combines style with practicality.",
      image: "/assets/collection-luxury.jpg",
      date: "Mar 15, 2024",
      readTime: "5 min read",
      author: "Design Team"
    },
    {
      title: "Water Conservation in Your Home",
      slug: "water-conservation-home",
      category: "Sustainability",
      excerpt: "Learn how modern sanitaryware technology can help reduce water consumption by up to 60% while maintaining excellent performance.",
      image: "/assets/collection-smart.jpg",
      date: "Mar 10, 2024",
      readTime: "4 min read",
      author: "Tech Team"
    },
    {
      title: "Choosing the Right Faucet for Your Style",
      slug: "choosing-right-faucet",
      category: "Product Guide",
      excerpt: "A comprehensive guide to selecting faucets that perfectly match your bathroom aesthetic, from classic to contemporary designs.",
      image: "/assets/collection-minimal.jpg",
      date: "Mar 5, 2024",
      readTime: "6 min read",
      author: "Product Team"
    },
    {
      title: "Smart Bathroom Technology Trends 2024",
      slug: "smart-bathroom-technology-2024",
      category: "Technology",
      excerpt: "Discover the latest innovations in bathroom technology, from touchless faucets to IoT-enabled shower systems.",
      image: "/assets/collection-smart.jpg",
      date: "Feb 28, 2024",
      readTime: "7 min read",
      author: "Tech Team"
    },
    {
      title: "Cleaning and Maintaining Your Sanitaryware",
      slug: "cleaning-maintaining-sanitaryware",
      category: "Maintenance",
      excerpt: "Essential tips to keep your bathroom fixtures looking pristine and functioning perfectly for years to come.",
      image: "/assets/hero-bathroom.jpg",
      date: "Feb 20, 2024",
      readTime: "5 min read",
      author: "Customer Care"
    },
    {
      title: "Small Bathroom Design Ideas",
      slug: "small-bathroom-design-ideas",
      category: "Design Tips",
      excerpt: "Maximize space and style in compact bathrooms with clever design solutions and space-saving fixtures.",
      image: "/assets/collection-minimal.jpg",
      date: "Feb 15, 2024",
      readTime: "6 min read",
      author: "Design Team"
    }
  ];

  const categories = [
    "All Posts",
    "Design Tips",
    "Product Guide",
    "Sustainability",
    "Technology",
    "Maintenance"
  ];

  const trendingArticles = [
    "Top 10 Bathroom Trends 2024",
    "How to Choose Wall-Hung vs Floor-Mounted",
    "Best Water-Saving Fixtures",
    "Luxury Bathroom on a Budget"
  ];

  return (
    <div className="min-h-screen pt-24 pb-8">
      <div className="section-container">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Bathroom Ideas & Tips</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Expert advice, design inspiration, and practical guides for your perfect bathroom
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Content */}
          <div className="flex-1">
            {/* Featured Post */}
            <div className="mb-12">
              <Link href={`/blog/${blogPosts[0].slug}`}>
                <Card className="overflow-hidden hover-lift cursor-pointer group">
                  <div className="grid md:grid-cols-2 gap-0">
                    <div className="aspect-video md:aspect-auto overflow-hidden">
                      <img 
                        src={blogPosts[0].image} 
                        alt={blogPosts[0].title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <CardContent className="p-8 flex flex-col justify-center">
                      <Badge className="mb-3 w-fit">Featured</Badge>
                      <Badge variant="secondary" className="mb-3 w-fit">{blogPosts[0].category}</Badge>
                      <h2 className="text-3xl font-bold mb-4 group-hover:text-primary transition-colors">
                        {blogPosts[0].title}
                      </h2>
                      <p className="text-muted-foreground mb-6">{blogPosts[0].excerpt}</p>
                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <span>{blogPosts[0].date}</span>
                        <span className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          {blogPosts[0].readTime}
                        </span>
                      </div>
                      <Button className="mt-6 w-fit group-hover:translate-x-2 transition-transform">
                        Read Article <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </CardContent>
                  </div>
                </Card>
              </Link>
            </div>

            {/* Blog Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {blogPosts.slice(1).map((post, index) => (
                <Link key={index} href={`/blog/${post.slug}`}>
                  <Card className="overflow-hidden hover-lift cursor-pointer group h-full">
                    <div className="aspect-video overflow-hidden">
                      <img 
                        src={post.image} 
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <CardContent className="p-6">
                      <Badge variant="secondary" className="mb-3">{post.category}</Badge>
                      <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4">{post.excerpt}</p>
                      <div className="flex items-center justify-between text-sm text-muted-foreground mb-3">
                        <span>{post.date}</span>
                        <span className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          {post.readTime}
                        </span>
                      </div>
                      <span className="text-sm font-medium text-primary inline-flex items-center group-hover:translate-x-2 transition-transform">
                        Read More <ArrowRight className="ml-1 w-4 h-4" />
                      </span>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-center gap-2 mt-12">
              <Button variant="outline" size="sm">Previous</Button>
              <Button variant="default" size="sm">1</Button>
              <Button variant="outline" size="sm">2</Button>
              <Button variant="outline" size="sm">3</Button>
              <Button variant="outline" size="sm">Next</Button>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:w-80 space-y-6">
            {/* Search */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Search Articles</h3>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input 
                    placeholder="Search..." 
                    className="pl-10" 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Categories */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Categories</h3>
                <div className="space-y-2">
                  {categories.map((category, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedCategory(category)}
                      className={`w-full text-left px-3 py-2 rounded-md hover:bg-secondary transition-colors text-sm ${
                        selectedCategory === category ? 'bg-secondary' : ''
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Trending */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Trending Articles</h3>
                <div className="space-y-3">
                  {trendingArticles.map((article, index) => (
                    <div key={index} className="flex items-start gap-3 group cursor-pointer">
                      <span className="text-2xl font-bold text-primary/20 group-hover:text-primary transition-colors">
                        {index + 1}
                      </span>
                      <p className="text-sm group-hover:text-primary transition-colors">
                        {article}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Newsletter */}
            <Card className="bg-primary text-primary-foreground">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">Subscribe to Our Newsletter</h3>
                <p className="text-sm mb-4 text-primary-foreground/90">
                  Get the latest tips and trends delivered to your inbox
                </p>
                <Input 
                  placeholder="Your email" 
                  className="mb-3 bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50"
                />
                <Button variant="outline" className="w-full bg-primary-foreground text-primary hover:bg-primary-foreground/90">
                  Subscribe
                </Button>
              </CardContent>
            </Card>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default Blog;