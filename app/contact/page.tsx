"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useState } from "react"

// Enhanced icons with better styling
const MapPin = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
)

const Phone = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
)

const Mail = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
)

const Clock = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="10" strokeWidth={1.5} />
    <polyline points="12,6 12,12 16,14" strokeWidth={1.5} />
  </svg>
)

const Send = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <line x1="22" y1="2" x2="11" y2="13" strokeWidth={1.5} />
    <polygon points="22,2 15,22 11,13 2,9 22,2" strokeWidth={1.5} />
  </svg>
)

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    inquiryType: 'general'
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsSubmitting(false)
    // Reset form or show success message
  }

  const contactInfo = [
    {
      icon: MapPin,
      title: "Visit Our Showroom",
      subtitle: "Experience luxury in person",
      details: ["123 Design Street, Bandra West", "Mumbai, Maharashtra 400050", "India"],
      highlight: "Open for visits"
    },
    {
      icon: Phone,
      title: "Call Us",
      subtitle: "Speak with our experts",
      details: ["+91 22 2640 1234", "+91 98765 43210", "Toll-free: 1800 123 4567"],
      highlight: "24/7 Support"
    },
    {
      icon: Mail,
      title: "Email Us",
      subtitle: "Get detailed responses",
      details: ["info@aixocera.com", "sales@aixocera.com", "support@aixocera.com"],
      highlight: "Quick response"
    }
  ]

  const businessHours = [
    { day: "Monday - Friday", hours: "9:00 AM - 7:00 PM" },
    { day: "Saturday", hours: "10:00 AM - 6:00 PM" },
    { day: "Sunday", hours: "11:00 AM - 5:00 PM" }
  ]

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] overflow-hidden flex items-center justify-center">
        <img 
          src="/assets/section-quality.jpg" 
          alt="Contact AIXO Cera" 
          className="absolute inset-0 w-full h-full object-cover scale-105" 
        />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/70 via-foreground/60 to-foreground/80"></div>
        
        <div className="relative section-container text-center space-y-6 z-10">
          <div className="space-y-4 animate-fade-in">
            <p className="text-background/80 text-sm uppercase tracking-[0.3em] font-light">
              Connect With Excellence
            </p>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-light text-background leading-tight tracking-tight">
              Let&apos;s Create Something
              <span className="block text-primary/90">Extraordinary</span>
            </h1>
          </div>
          
          <p className="text-lg md:text-xl text-background/90 max-w-2xl mx-auto font-light leading-relaxed animate-fade-in">
            Ready to transform your space? Our design experts are here to guide you through 
            every step of your luxury bathroom journey.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6 animate-fade-in">
            <Button 
              asChild 
              size="lg"
              className="bg-background text-foreground hover:bg-background/90 uppercase tracking-wider text-sm font-light"
            >
              <a href="#contact-form">Start Your Project</a>
            </Button>
            <Button 
              asChild 
              size="lg"
              variant="outline"
              className="bg-transparent border-2 border-background text-background hover:bg-background hover:text-foreground uppercase tracking-wider text-sm font-light"
            >
              <a href="#showroom">Visit Showroom</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 md:py-28 bg-background" id="showroom">
        <div className="section-container">
          <div className="text-center mb-16">
            <p className="text-muted-foreground text-sm uppercase tracking-wider mb-4">Get In Touch</p>
            <h2 className="text-4xl md:text-5xl font-light tracking-wide mb-6">
              Multiple Ways to Connect
            </h2>
            <p className="text-lg text-muted-foreground font-light max-w-2xl mx-auto">
              Choose the most convenient way to reach our team of bathroom design specialists
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
            {contactInfo.map((info, index) => (
              <Card key={index} className="group hover-lift border-0 shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden">
                <CardContent className="p-8 text-center space-y-6 relative">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-primary/5 rounded-full -translate-y-10 translate-x-10 group-hover:scale-150 transition-transform duration-700"></div>
                  
                  <div className="relative">
                    <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-primary/10 to-primary/20 text-primary mb-4 group-hover:scale-110 transition-transform duration-300">
                      <info.icon className="w-10 h-10" />
                    </div>
                    
                    <div className="space-y-2 mb-4">
                      <h3 className="text-2xl font-light tracking-wide">{info.title}</h3>
                      <p className="text-sm text-primary font-medium uppercase tracking-wider">{info.subtitle}</p>
                    </div>
                    
                    <div className="space-y-2 mb-4">
                      {info.details.map((detail, idx) => (
                        <p key={idx} className="text-muted-foreground leading-relaxed">{detail}</p>
                      ))}
                    </div>
                    
                    <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium uppercase tracking-wider">
                      {info.highlight}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Business Hours */}
          <div className="max-w-4xl mx-auto">
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-center justify-center mb-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mr-4">
                    <Clock className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-light tracking-wide">Business Hours</h3>
                    <p className="text-muted-foreground">Visit us during these times</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {businessHours.map((schedule, index) => (
                    <div key={index} className="text-center p-4 rounded-lg bg-muted/30">
                      <p className="font-medium mb-1">{schedule.day}</p>
                      <p className="text-muted-foreground text-sm">{schedule.hours}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 md:py-28 bg-muted/20" id="contact-form">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-muted-foreground text-sm uppercase tracking-wider mb-4">Start Your Journey</p>
              <h2 className="text-4xl md:text-5xl font-light tracking-wide mb-6">
                Tell Us About Your Project
              </h2>
              <p className="text-lg text-muted-foreground font-light max-w-2xl mx-auto">
                Share your vision with us and let our experts create a personalized solution for your space
              </p>
            </div>

            <Card className="border-0 shadow-2xl overflow-hidden">
              <CardContent className="p-0">
                <div className="grid grid-cols-1 lg:grid-cols-5">
                  {/* Form Section */}
                  <div className="lg:col-span-3 p-8 md:p-12">
                    <form onSubmit={handleSubmit} className="space-y-6">
                      {/* Inquiry Type */}
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Project Type</label>
                        <div className="grid grid-cols-2 gap-3">
                          {['Residential', 'Commercial', 'Renovation', 'New Build'].map((type) => (
                            <button
                              key={type}
                              type="button"
                              onClick={() => setFormData({...formData, inquiryType: type.toLowerCase()})}
                              className={`p-3 text-sm border rounded-lg transition-all duration-200 ${
                                formData.inquiryType === type.toLowerCase()
                                  ? 'border-primary bg-primary/10 text-primary'
                                  : 'border-input hover:border-primary/50'
                              }`}
                            >
                              {type}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Personal Information */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Full Name *</label>
                          <Input 
                            placeholder="Enter your full name"
                            value={formData.name}
                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                            className="h-12"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Email Address *</label>
                          <Input 
                            type="email"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                            className="h-12"
                            required
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Phone Number</label>
                          <Input 
                            type="tel"
                            placeholder="Enter your phone number"
                            value={formData.phone}
                            onChange={(e) => setFormData({...formData, phone: e.target.value})}
                            className="h-12"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Subject *</label>
                          <Input 
                            placeholder="Brief subject of your inquiry"
                            value={formData.subject}
                            onChange={(e) => setFormData({...formData, subject: e.target.value})}
                            className="h-12"
                            required
                          />
                        </div>
                      </div>

                      {/* Message */}
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Project Details *</label>
                        <Textarea 
                          placeholder="Tell us about your project requirements, timeline, budget range, and any specific preferences..."
                          value={formData.message}
                          onChange={(e) => setFormData({...formData, message: e.target.value})}
                          className="min-h-[120px] resize-none"
                          required
                        />
                      </div>

                      {/* Submit Button */}
                      <Button 
                        type="submit" 
                        size="lg" 
                        disabled={isSubmitting}
                        className="w-full h-12 uppercase tracking-wider font-light group"
                      >
                        {isSubmitting ? (
                          <div className="flex items-center">
                            <div className="w-4 h-4 border-2 border-background/30 border-t-background rounded-full animate-spin mr-2"></div>
                            Sending Message...
                          </div>
                        ) : (
                          <div className="flex items-center">
                            Send Message
                            <Send className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                          </div>
                        )}
                      </Button>
                    </form>
                  </div>

                  {/* Info Section */}
                  <div className="lg:col-span-2 bg-gradient-to-br from-primary/10 to-primary/5 p-8 md:p-12 flex flex-col justify-center">
                    <div className="space-y-8">
                      <div>
                        <h3 className="text-2xl font-light tracking-wide mb-4">Why Choose AIXO Cera?</h3>
                        <div className="space-y-4">
                          {[
                            'Premium quality materials and craftsmanship',
                            'Personalized design consultation',
                            'Complete project management',
                            'Nationwide installation support',
                            '10-year comprehensive warranty'
                          ].map((benefit, index) => (
                            <div key={index} className="flex items-start">
                              <div className="w-2 h-2 rounded-full bg-primary mt-2 mr-3 shrink-0"></div>
                              <p className="text-sm text-muted-foreground leading-relaxed">{benefit}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <div className="p-6 bg-background/50 rounded-lg border border-primary/20">
                        <p className="text-sm text-muted-foreground mb-2 uppercase tracking-wider font-medium">Response Time</p>
                        <p className="text-lg font-light">We typically respond within <span className="text-primary font-medium">2-4 hours</span> during business hours</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 md:py-28 bg-background">
        <div className="section-container">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-light tracking-wide mb-6">
              Visit Our Experience Center
            </h2>
            <p className="text-lg text-muted-foreground font-light max-w-2xl mx-auto">
              Immerse yourself in our luxury bathroom displays and experience the quality firsthand
            </p>
          </div>

          <Card className="border-0 shadow-2xl overflow-hidden">
            <CardContent className="p-0">
              <div className="aspect-video bg-muted/20 flex items-center justify-center">
                <div className="text-center space-y-4">
                  <MapPin className="w-16 h-16 text-primary mx-auto" />
                  <div>
                    <h3 className="text-xl font-light tracking-wide mb-2">Interactive Map Coming Soon</h3>
                    <p className="text-muted-foreground">123 Design Street, Bandra West, Mumbai 400050</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}

export default Contact