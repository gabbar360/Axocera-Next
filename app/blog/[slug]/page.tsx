"use client";

import { use } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Clock, User, Calendar, Share2, Facebook, Twitter, Linkedin } from "lucide-react";

const blogPosts = [
  {
    title: "5 Tips for Modern Bathroom Design",
    slug: "modern-bathroom-design-tips",
    category: "Design Tips",
    excerpt: "Transform your bathroom into a spa-like retreat with these expert tips for creating a modern, functional space that combines style with practicality.",
    image: "/assets/collection-luxury.jpg",
    date: "Mar 15, 2024",
    readTime: "5 min read",
    author: "Design Team",
    content: `
      <h2>Creating Your Perfect Modern Bathroom</h2>
      <p>Modern bathroom design is all about creating a space that combines functionality with aesthetic appeal. Here are five essential tips to help you achieve the perfect modern bathroom.</p>
      
      <h3>1. Embrace Minimalism</h3>
      <p>Clean lines and uncluttered spaces are hallmarks of modern design. Choose fixtures with simple, geometric shapes and avoid ornate details. Wall-mounted vanities and toilets can help create a sense of space and make cleaning easier.</p>
      
      <h3>2. Focus on Quality Materials</h3>
      <p>Invest in high-quality materials like natural stone, ceramic tiles, and premium fixtures. These materials not only look better but also last longer and require less maintenance over time.</p>
      
      <h3>3. Optimize Lighting</h3>
      <p>Good lighting is crucial in a bathroom. Combine ambient, task, and accent lighting to create a well-lit space. Consider LED strips behind mirrors or under vanities for a modern touch.</p>
      
      <h3>4. Choose a Neutral Color Palette</h3>
      <p>Stick to neutral colors like whites, grays, and beiges as your base, then add personality with accessories and plants. This approach ensures your bathroom won't look dated in a few years.</p>
      
      <h3>5. Add Smart Technology</h3>
      <p>Incorporate smart features like motion-sensor faucets, heated floors, or smart mirrors to enhance both convenience and the modern feel of your bathroom.</p>
    `
  },
  {
    title: "Water Conservation in Your Home",
    slug: "water-conservation-home",
    category: "Sustainability",
    excerpt: "Learn how modern sanitaryware technology can help reduce water consumption by up to 60% while maintaining excellent performance.",
    image: "/assets/collection-smart.jpg",
    date: "Mar 10, 2024",
    readTime: "4 min read",
    author: "Tech Team",
    content: `
      <h2>Smart Water Conservation Solutions</h2>
      <p>Water conservation has become increasingly important, and modern bathroom technology offers numerous ways to reduce consumption without sacrificing performance.</p>
      
      <h3>Low-Flow Fixtures</h3>
      <p>Modern low-flow toilets, faucets, and showerheads can significantly reduce water usage. Look for WaterSense certified products that meet EPA standards for efficiency.</p>
      
      <h3>Smart Sensors</h3>
      <p>Motion-activated faucets and toilets eliminate waste from fixtures left running. These smart sensors ensure water flows only when needed.</p>
      
      <h3>Dual-Flush Technology</h3>
      <p>Dual-flush toilets offer two flush options - a full flush for solid waste and a reduced flush for liquid waste, saving thousands of gallons per year.</p>
    `
  },
  {
    title: "Choosing the Right Faucet for Your Style",
    slug: "choosing-right-faucet",
    category: "Product Guide",
    excerpt: "A comprehensive guide to selecting faucets that perfectly match your bathroom aesthetic, from classic to contemporary designs.",
    image: "/assets/collection-minimal.jpg",
    date: "Mar 5, 2024",
    readTime: "6 min read",
    author: "Product Team",
    content: `
      <h2>Faucet Selection Guide</h2>
      <p>The right faucet can make or break your bathroom design. Here's how to choose the perfect one for your space.</p>
      
      <h3>Consider Your Style</h3>
      <p>Match your faucet to your overall bathroom aesthetic. Modern bathrooms benefit from clean, geometric designs, while traditional spaces work well with more ornate options.</p>
      
      <h3>Finish Options</h3>
      <p>Popular finishes include chrome, brushed nickel, matte black, and brass. Consider maintenance requirements and how the finish will age over time.</p>
      
      <h3>Functionality Features</h3>
      <p>Look for features like single-handle operation, pull-out sprayers, or touchless activation based on your needs and preferences.</p>
    `
  },
  {
    title: "Smart Bathroom Technology Trends 2024",
    slug: "smart-bathroom-technology-2024",
    category: "Technology",
    excerpt: "Discover the latest innovations in bathroom technology, from touchless faucets to IoT-enabled shower systems.",
    image: "/assets/collection-smart.jpg",
    date: "Feb 28, 2024",
    readTime: "7 min read",
    author: "Tech Team",
    content: `
      <h2>The Future of Bathroom Technology</h2>
      <p>2024 brings exciting innovations in bathroom technology that enhance comfort, efficiency, and hygiene.</p>
      
      <h3>IoT Integration</h3>
      <p>Smart bathrooms now connect to home automation systems, allowing voice control and smartphone app management of lighting, temperature, and water flow.</p>
      
      <h3>Advanced Shower Systems</h3>
      <p>Digital shower controls offer precise temperature and flow control, with some systems featuring multiple spray patterns and aromatherapy options.</p>
      
      <h3>Smart Mirrors</h3>
      <p>Interactive mirrors with built-in displays, lighting controls, and even health monitoring capabilities are becoming more accessible.</p>
    `
  },
  {
    title: "Cleaning and Maintaining Your Sanitaryware",
    slug: "cleaning-maintaining-sanitaryware",
    category: "Maintenance",
    excerpt: "Essential tips to keep your bathroom fixtures looking pristine and functioning perfectly for years to come.",
    image: "/assets/hero-bathroom.jpg",
    date: "Feb 20, 2024",
    readTime: "5 min read",
    author: "Customer Care",
    content: `
      <h2>Proper Maintenance for Longevity</h2>
      <p>Regular maintenance keeps your bathroom fixtures looking new and functioning properly for years to come.</p>
      
      <h3>Daily Cleaning Routine</h3>
      <p>Wipe down surfaces after each use to prevent water spots and soap buildup. Use mild, non-abrasive cleaners to protect finishes.</p>
      
      <h3>Weekly Deep Clean</h3>
      <p>Perform a thorough cleaning weekly, paying attention to grout lines, faucet aerators, and hard-to-reach areas where buildup commonly occurs.</p>
      
      <h3>Preventive Maintenance</h3>
      <p>Check for leaks, loose connections, and signs of wear regularly. Address small issues promptly to prevent larger problems.</p>
    `
  },
  {
    title: "Small Bathroom Design Ideas",
    slug: "small-bathroom-design-ideas",
    category: "Design Tips",
    excerpt: "Maximize space and style in compact bathrooms with clever design solutions and space-saving fixtures.",
    image: "/assets/collection-minimal.jpg",
    date: "Feb 15, 2024",
    readTime: "6 min read",
    author: "Design Team",
    content: `
      <h2>Maximizing Small Bathroom Spaces</h2>
      <p>Small bathrooms can be both functional and beautiful with the right design strategies and space-saving solutions.</p>
      
      <h3>Vertical Storage</h3>
      <p>Use wall-mounted cabinets and shelving to maximize storage without taking up floor space. Consider recessed storage in shower areas.</p>
      
      <h3>Light Colors and Mirrors</h3>
      <p>Light colors reflect light and make spaces feel larger. Large mirrors can double the visual space and improve lighting.</p>
      
      <h3>Compact Fixtures</h3>
      <p>Choose space-efficient fixtures like corner sinks, wall-mounted toilets, and sliding shower doors to maximize available space.</p>
    `
  }
];

export default function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const post = blogPosts.find(p => p.slug === slug);
  
  if (!post) {
    notFound();
  }

  const relatedPosts = blogPosts
    .filter(p => p.slug !== slug && p.category === post.category)
    .slice(0, 2);

  return (
    <div className="min-h-screen pt-24 pb-8">
      <div className="section-container">
        {/* Back Button */}
        <div className="mb-8">
          <Link href="/blog">
            <Button variant="outline" className="group">
              <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
              Back to Blog
            </Button>
          </Link>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Content */}
          <article className="flex-1">
            {/* Hero Image */}
            <div className="aspect-video overflow-hidden rounded-lg mb-8">
              <img 
                src={post.image} 
                alt={post.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Article Header */}
            <div className="mb-8">
              <Badge variant="secondary" className="mb-4">{post.category}</Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">{post.title}</h1>
              <p className="text-xl text-muted-foreground mb-6">{post.excerpt}</p>
              
              {/* Meta Info */}
              <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
                <div className="flex items-center">
                  <User className="w-4 h-4 mr-2" />
                  {post.author}
                </div>
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 mr-2" />
                  {post.date}
                </div>
                <div className="flex items-center">
                  <Clock className="w-4 h-4 mr-2" />
                  {post.readTime}
                </div>
              </div>
            </div>

            {/* Article Content */}
            <div 
              className="prose prose-lg max-w-none mb-12"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            {/* Share Buttons */}
            <div className="border-t pt-8 mb-12">
              <h3 className="text-lg font-semibold mb-4">Share this article</h3>
              <div className="flex gap-4">
                <Button variant="outline" size="sm">
                  <Facebook className="w-4 h-4 mr-2" />
                  Facebook
                </Button>
                <Button variant="outline" size="sm">
                  <Twitter className="w-4 h-4 mr-2" />
                  Twitter
                </Button>
                <Button variant="outline" size="sm">
                  <Linkedin className="w-4 h-4 mr-2" />
                  LinkedIn
                </Button>
              </div>
            </div>

            {/* Related Posts */}
            {relatedPosts.length > 0 && (
              <div className="border-t pt-12">
                <h3 className="text-2xl font-bold mb-6">Related Articles</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {relatedPosts.map((relatedPost) => (
                    <Link key={relatedPost.slug} href={`/blog/${relatedPost.slug}`}>
                      <Card className="overflow-hidden hover-lift cursor-pointer group h-full">
                        <div className="aspect-video overflow-hidden">
                          <img 
                            src={relatedPost.image} 
                            alt={relatedPost.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                        </div>
                        <CardContent className="p-6">
                          <Badge variant="secondary" className="mb-3">{relatedPost.category}</Badge>
                          <h4 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                            {relatedPost.title}
                          </h4>
                          <p className="text-sm text-muted-foreground mb-3">{relatedPost.excerpt}</p>
                          <div className="flex items-center text-sm text-muted-foreground">
                            <Clock className="w-4 h-4 mr-1" />
                            {relatedPost.readTime}
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </article>

          {/* Sidebar */}
          <aside className="lg:w-80 space-y-6">
            {/* Author Info */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">About the Author</h3>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <User className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">{post.author}</p>
                    <p className="text-sm text-muted-foreground">Expert Writer</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">
                  Passionate about creating beautiful and functional bathroom spaces with the latest design trends and technology.
                </p>
              </CardContent>
            </Card>

            {/* Table of Contents */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">In This Article</h3>
                <div className="space-y-2 text-sm">
                  <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">
                    Introduction
                  </a>
                  <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">
                    Key Points
                  </a>
                  <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">
                    Implementation Tips
                  </a>
                  <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">
                    Conclusion
                  </a>
                </div>
              </CardContent>
            </Card>

            {/* Newsletter */}
            <Card className="bg-primary text-primary-foreground">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">Stay Updated</h3>
                <p className="text-sm mb-4 text-primary-foreground/90">
                  Get the latest bathroom design tips and trends
                </p>
                <Button variant="outline" className="w-full bg-primary-foreground text-primary hover:bg-primary-foreground/90">
                  Subscribe Now
                </Button>
              </CardContent>
            </Card>
          </aside>
        </div>
      </div>
    </div>
  );
}