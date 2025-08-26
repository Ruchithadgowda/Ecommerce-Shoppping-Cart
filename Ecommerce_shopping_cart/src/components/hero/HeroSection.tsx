import { Button } from "@/components/ui/button";
import { ArrowRight, ShoppingBag } from "lucide-react";
import heroBanner from "@/assets/hero-banner.jpg";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0">
        <img
          src={heroBanner}
          alt="Premium lifestyle products"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-transparent" />
      </div>
      
      {/* Content */}
      <div className="relative container mx-auto px-4 py-24 md:py-32">
        <div className="max-w-2xl">
          <div className="mb-6">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-accent text-accent-foreground">
              New Collection
            </span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Discover
            <span className="block bg-gradient-to-r from-accent to-accent-hover bg-clip-text text-transparent">
              Premium Quality
            </span>
            Products
          </h1>
          
          <p className="text-xl text-white/90 mb-8 leading-relaxed">
            Elevate your lifestyle with our curated collection of premium products. 
            From cutting-edge technology to timeless accessories, find everything you need.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button variant="hero" size="lg" className="group">
              <ShoppingBag className="h-5 w-5 mr-2" />
              Shop Now
              <ArrowRight className="h-5 w-5 ml-2 transition-transform group-hover:translate-x-1" />
            </Button>
            
            <Button variant="cart-outline" size="lg" className="bg-white/10 border-white/20 text-white hover:bg-white hover:text-primary">
              View Collection
            </Button>
          </div>
          
          {/* Stats */}
          <div className="flex gap-8 mt-12 pt-8 border-t border-white/20">
            <div>
              <div className="text-2xl font-bold text-white">10K+</div>
              <div className="text-white/70">Happy Customers</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white">500+</div>
              <div className="text-white/70">Premium Products</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white">99%</div>
              <div className="text-white/70">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute top-1/4 right-10 w-20 h-20 bg-accent/20 rounded-full blur-xl" />
      <div className="absolute bottom-1/4 right-1/4 w-32 h-32 bg-white/10 rounded-full blur-xl" />
    </section>
  );
};

export default HeroSection;