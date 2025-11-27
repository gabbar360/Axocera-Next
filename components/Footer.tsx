import Link from 'next/link'
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-foreground text-background">
      <div className="section-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <h3 className="text-2xl font-light tracking-wide">AIXO Cera</h3>
            <p className="text-background/80 font-light leading-relaxed">
              Premium bathware excellence since 2016. Transforming bathrooms into sanctuaries of comfort and sophistication.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="text-background/60 hover:text-background transition-colors">
                <Facebook className="w-5 h-5" />
              </Link>
              <Link href="#" className="text-background/60 hover:text-background transition-colors">
                <Instagram className="w-5 h-5" />
              </Link>
              <Link href="#" className="text-background/60 hover:text-background transition-colors">
                <Twitter className="w-5 h-5" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-light tracking-wide">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="/" className="text-background/80 hover:text-background transition-colors font-light">Home</Link></li>
              <li><Link href="/catalog" className="text-background/80 hover:text-background transition-colors font-light">Catalog</Link></li>
              <li><Link href="/about" className="text-background/80 hover:text-background transition-colors font-light">About Us</Link></li>
              <li><Link href="/contact" className="text-background/80 hover:text-background transition-colors font-light">Contact</Link></li>
            </ul>
          </div>

          {/* Collections */}
          <div className="space-y-4">
            <h4 className="text-lg font-light tracking-wide">Collections</h4>
            <ul className="space-y-2">
              <li><Link href="/catalog" className="text-background/80 hover:text-background transition-colors font-light">Wash Basins</Link></li>
              <li><Link href="/catalog" className="text-background/80 hover:text-background transition-colors font-light">Toilets</Link></li>
              <li><Link href="/catalog" className="text-background/80 hover:text-background transition-colors font-light">Bathtubs</Link></li>
              <li><Link href="/catalog" className="text-background/80 hover:text-background transition-colors font-light">Accessories</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-light tracking-wide">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="w-4 h-4 text-background/60" />
                <span className="text-background/80 font-light text-sm">123 Design Street, City, Country</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-background/60" />
                <span className="text-background/80 font-light text-sm">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-background/60" />
                <span className="text-background/80 font-light text-sm">info@aixocera.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-background/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-background/60 text-sm font-light">
            © 2024 AIXO Cera. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/privacy" className="text-background/60 hover:text-background transition-colors text-sm font-light">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-background/60 hover:text-background transition-colors text-sm font-light">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer