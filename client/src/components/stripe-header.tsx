import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { gsap } from 'gsap';

export default function StripeHeader() {
  const gradientLayer1Ref = useRef<HTMLDivElement>(null);
  const gradientLayer2Ref = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Animaciones GSAP para gradientes principales
    if (gradientLayer1Ref.current) {
      gsap.to(gradientLayer1Ref.current, {
        x: "20%",
        y: "-15%",
        rotation: 25,
        duration: 12,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    }

    if (gradientLayer2Ref.current) {
      gsap.to(gradientLayer2Ref.current, {
        x: "-20%",
        y: "20%",
        rotation: -30,
        duration: 15,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    }

    // Animación del glare (destello)
    if (glareRef.current) {
      gsap.to(glareRef.current, {
        x: "10%",
        y: "10%",
        duration: 15,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    }
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="inicio" className="relative w-full h-screen overflow-hidden bg-[#0a0a0f]">
      {/* Capa de gradiente principal */}
      <div 
        ref={gradientLayer1Ref}
        className="absolute w-[300%] h-[300%] top-[-100%] right-[-50%] opacity-80"
        style={{
          background: 'conic-gradient(from 0deg at 50% 50%, transparent 0%, #E91E63 20%, #9C27B0 50%, #2196F3 80%, transparent 100%)',
          mixBlendMode: 'screen'
        }}
      />

      {/* Capa de gradiente secundaria */}
      <div 
        ref={gradientLayer2Ref}
        className="absolute w-[280%] h-[280%] top-[-80%] left-[-40%] opacity-70"
        style={{
          background: 'conic-gradient(from 90deg at 30% 70%, transparent 0%, #FF4081 25%, #AB47BC 55%, #42A5F5 85%, transparent 100%)',
          mixBlendMode: 'overlay'
        }}
      />

      {/* Glare (destello principal) */}
      <div
        ref={glareRef}
        className="absolute inset-0 pointer-events-none opacity-35"
        style={{
          background: 'radial-gradient(circle at 30% 40%, rgba(255,255,255,0.4), transparent 70%)',
          mixBlendMode: 'overlay'
        }}
      />

      {/* Destello secundario estático */}
      <div
        className="absolute inset-0 pointer-events-none opacity-25"
        style={{
          background: `
            radial-gradient(ellipse at 70% 20%, rgba(233, 30, 99, 0.3), transparent 60%),
            linear-gradient(135deg, 
              rgba(156, 39, 176, 0.1) 0%, 
              rgba(33, 150, 243, 0.15) 50%, 
              rgba(255, 64, 129, 0.1) 100%
            )
          `,
          mixBlendMode: 'screen'
        }}
      />

      {/* Contenido del header */}
      <div className="relative z-20 flex flex-col items-center justify-center h-full text-center px-4">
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
