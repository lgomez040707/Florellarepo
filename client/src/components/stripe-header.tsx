import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";

export default function StripeHeader() {
  const layer1Ref = useRef<HTMLDivElement>(null);
  const layer2Ref = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadGSAP = async () => {
      // Load GSAP from CDN
      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js';
      script.onload = () => {
        const gsap = (window as any).gsap;
        
        if (gsap && layer1Ref.current && layer2Ref.current && overlayRef.current) {
          // Animate gradient layers with continuous motion
          gsap.to(layer1Ref.current, {
            x: "15%",
            y: "-10%",
            rotation: 20,
            duration: 20,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
          });

          gsap.to(layer2Ref.current, {
            x: "-25%",
            y: "15%",
            rotation: -25,
            duration: 25,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
          });

          gsap.to(overlayRef.current, {
            opacity: 0.2,
            duration: 8,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
          });
        }
      };
      document.head.appendChild(script);
    };

    loadGSAP();
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="inicio" className="relative w-full h-screen overflow-hidden">
      {/* Animated Gradient Layers */}
      <div 
        ref={layer1Ref}
        className="gradient-layer-1 absolute w-[400%] h-[400%] top-[-150%] right-[-100%] mix-blend-screen opacity-70"
      />
      <div 
        ref={layer2Ref}
        className="gradient-layer-2 absolute w-[350%] h-[350%] top-[-100%] left-[-50%] mix-blend-screen opacity-60"
      />
      <div 
        ref={overlayRef}
        className="gradient-overlay absolute inset-0 opacity-40"
      />
      
      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight" data-testid="text-main-title">
            Florella
            <span className="block text-4xl md:text-5xl lg:text-6xl text-white/90 mt-2">
              Eventos y Detalles
            </span>
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-8 leading-relaxed" data-testid="text-hero-description">
            Creamos experiencias únicas a través del arte floral. Desde bodas elegantes hasta eventos corporativos, cada detalle cuenta nuestra historia de pasión y dedicación.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={() => scrollToSection('servicios')}
              className="bg-white text-foreground px-8 py-4 rounded-full font-semibold hover:bg-white/90 transition-all duration-200 shadow-lg"
              data-testid="button-explore-services"
            >
              Explorar Servicios
            </Button>
            <Button 
              onClick={() => scrollToSection('galeria')}
              variant="outline"
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-foreground transition-all duration-200"
              data-testid="button-view-gallery"
            >
              Ver Galería
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
