import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold bg-gradient-accent bg-clip-text text-transparent">
              CartConquer
            </h3>
            <p className="text-primary-foreground/80 leading-relaxed">
              Your destination for premium products and exceptional shopping experiences.
            </p>
            <div className="flex space-x-4">
              <Button variant="ghost" size="icon" className="text-primary-foreground hover:text-accent">
                <Facebook className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-primary-foreground hover:text-accent">
                <Twitter className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-primary-foreground hover:text-accent">
                <Instagram className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <nav className="flex flex-col space-y-2">
              <a href="#" className="text-primary-foreground/80 hover:text-accent transition-colors">
                About Us
              </a>
              <a href="#" className="text-primary-foreground/80 hover:text-accent transition-colors">
                Shop
              </a>
              <a href="#" className="text-primary-foreground/80 hover:text-accent transition-colors">
                Categories
              </a>
              <a href="#" className="text-primary-foreground/80 hover:text-accent transition-colors">
                Deals
              </a>
              <a href="#" className="text-primary-foreground/80 hover:text-accent transition-colors">
                Contact
              </a>
            </nav>
          </div>

          {/* Customer Service */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Customer Service</h4>
            <nav className="flex flex-col space-y-2">
              <a href="#" className="text-primary-foreground/80 hover:text-accent transition-colors">
                Help Center
              </a>
              <a href="#" className="text-primary-foreground/80 hover:text-accent transition-colors">
                Returns & Exchanges
              </a>
              <a href="#" className="text-primary-foreground/80 hover:text-accent transition-colors">
                Shipping Info
              </a>
              <a href="#" className="text-primary-foreground/80 hover:text-accent transition-colors">
                Size Guide
              </a>
              <a href="#" className="text-primary-foreground/80 hover:text-accent transition-colors">
                Track Your Order
              </a>
            </nav>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Stay Updated</h4>
            <p className="text-primary-foreground/80 text-sm">
              Subscribe to get special offers and latest updates.
            </p>
            <div className="flex gap-2">
              <Input 
                placeholder="Enter your email"
                className="bg-background/10 border-background/20 text-primary-foreground placeholder:text-primary-foreground/50"
              />
              <Button variant="cart" size="default">
                Subscribe
              </Button>
            </div>
            
            {/* Contact Info */}
            <div className="space-y-2 pt-4">
              <div className="flex items-center gap-2 text-sm text-primary-foreground/80">
                <Mail className="h-4 w-4" />
                support@cartconquer.com
              </div>
              <div className="flex items-center gap-2 text-sm text-primary-foreground/80">
                <Phone className="h-4 w-4" />
                +1 (555) 123-4567
              </div>
              <div className="flex items-center gap-2 text-sm text-primary-foreground/80">
                <MapPin className="h-4 w-4" />
                123 Commerce St, City, State 12345
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-primary-foreground/60 text-sm">
            © 2024 CartConquer. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-primary-foreground/60 hover:text-accent text-sm transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-primary-foreground/60 hover:text-accent text-sm transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-primary-foreground/60 hover:text-accent text-sm transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;