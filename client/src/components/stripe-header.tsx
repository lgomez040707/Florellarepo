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
        x: "15%",
        y: "-10%",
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
      {/* Capa de gradiente principal - Phoenix Fire + Neon Glow */}
      <div 
        ref={gradientLayer1Ref}
        className="absolute w-[350%] h-[350%] top-[-125%] right-[-75%] opacity-75"
        style={{
          background: `
            conic-gradient(from 0deg at 50% 50%, 
              transparent 0%, 
              #ff512f 15%, 
              #dd2476 35%, 
              #ff006e 55%, 
              #8338ec 75%, 
              transparent 95%
            )
          `,
          mixBlendMode: 'screen'
        }}
      />

      {/* Capa de gradiente secundaria - Cyber Punk + Electric Violet */}
      <div 
        ref={gradientLayer2Ref}
        className="absolute w-[320%] h-[320%] top-[-100%] left-[-60%] opacity-65"
        style={{
          background: `
            conic-gradient(from 90deg at 30% 70%, 
              transparent 10%, 
              #ff073a 25%, 
              #f700ff 45%, 
              #a770ef 65%, 
              #3a86ff 85%, 
              transparent 100%
            )
          `,
          mixBlendMode: 'overlay'
        }}
      />

      {/* Gradiente base estático - Aurora Borealis */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          background: `
            linear-gradient(45deg, #a8edea 0%, #fed6e3 100%)
          `,
          mixBlendMode: 'multiply'
        }}
      />

      {/* Glare principal (destello) */}
      <div
        ref={glareRef}
        className="absolute inset-0 pointer-events-none opacity-35"
        style={{
          background: 'radial-gradient(circle at 30% 40%, rgba(255,255,255,0.4), transparent 70%)',
          mixBlendMode: 'overlay'
        }}
      />

      {/* Destello secundario - Miami Vice */}
      <div
        className="absolute inset-0 pointer-events-none opacity-25"
        style={{
          background: `
            radial-gradient(ellipse at 75% 25%, rgba(240, 147, 251, 0.3), transparent 65%),
            radial-gradient(ellipse at 25% 75%, rgba(245, 87, 108, 0.2), transparent 55%)
          `,
          mixBlendMode: 'screen'
        }}
      />

      {/* Contenido del header */}
      <div className="relative z-20 flex flex-col items-center justify-center h-full text-center px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight drop-shadow-lg" data-testid="text-main-title">
            Florella
            <span className="block text-4xl md:text-5xl lg:text-6xl text-white/90 mt-2">
              Eventos y Detalles
            </span>
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-8 leading-relaxed drop-shadow-md" data-testid="text-hero-description">
            Creamos experiencias únicas a través del arte floral. Desde bodas elegantes hasta eventos corporativos, cada detalle cuenta nuestra historia de pasión y dedicación.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={() => scrollToSection('servicios')}
              className="bg-white/95 text-foreground px-8 py-4 rounded-full font-semibold hover:bg-white transition-all duration-200 shadow-xl backdrop-blur-sm"
              data-testid="button-explore-services"
            >
              Explorar Servicios
            </Button>
            <Button 
              onClick={() => scrollToSection('galeria')}
              variant="outline"
              className="border-2 border-white/80 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/20 hover:border-white transition-all duration-200 backdrop-blur-sm"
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
