import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setIsMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/90 backdrop-blur-lg' : 'bg-white/80 backdrop-blur-md'
    } border-b border-border`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <span className="text-2xl font-bold text-primary" data-testid="logo-florella">Florella</span>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <button 
                onClick={() => scrollToSection('inicio')}
                className="text-foreground hover:text-primary transition-colors duration-200"
                data-testid="nav-inicio"
              >
                Inicio
              </button>
              <button 
                onClick={() => scrollToSection('servicios')}
                className="text-foreground hover:text-primary transition-colors duration-200"
                data-testid="nav-servicios"
              >
                Servicios
              </button>
              <button 
                onClick={() => scrollToSection('galeria')}
                className="text-foreground hover:text-primary transition-colors duration-200"
                data-testid="nav-galeria"
              >
                Galería
              </button>
              <button 
                onClick={() => scrollToSection('contacto')}
                className="text-foreground hover:text-primary transition-colors duration-200"
                data-testid="nav-contacto"
              >
                Contacto
              </button>
            </div>
          </div>
          
          {/* Mobile Menu Button con efecto glassmorphism como Stripe */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="relative p-2 rounded-lg text-foreground hover:text-primary transition-all duration-200 bg-white/20 backdrop-blur-sm border border-white/30 hover:bg-white/30"
              data-testid="button-mobile-menu"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
        
        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-border">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white/95 backdrop-blur-md">
              <button 
                onClick={() => scrollToSection('inicio')}
                className="block w-full text-left px-3 py-2 text-foreground hover:text-primary transition-colors duration-200"
                data-testid="mobile-nav-inicio"
              >
                Inicio
              </button>
              <button 
                onClick={() => scrollToSection('servicios')}
                className="block w-full text-left px-3 py-2 text-foreground hover:text-primary transition-colors duration-200"
                data-testid="mobile-nav-servicios"
              >
                Servicios
              </button>
              <button 
                onClick={() => scrollToSection('galeria')}
                className="block w-full text-left px-3 py-2 text-foreground hover:text-primary transition-colors duration-200"
                data-testid="mobile-nav-galeria"
              >
                Galería
              </button>
              <button 
                onClick={() => scrollToSection('contacto')}
                className="block w-full text-left px-3 py-2 text-foreground hover:text-primary transition-colors duration-200"
                data-testid="mobile-nav-contacto"
              >
                Contacto
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
