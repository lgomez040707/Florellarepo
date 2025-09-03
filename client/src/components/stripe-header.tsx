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
    <section id="inicio" className="relative w-full h-screen overflow-hidden bg-gradient-to-br from-white via-rose-50 to-pink-50">
      {/* Capa de gradiente principal - Colores exactos de Stripe */}
      <div 
        ref={gradientLayer1Ref}
        className="absolute w-[300%] h-[300%] top-[-100%] right-[-50%] opacity-60"
        style={{
          background: `
            linear-gradient(135deg, 
              #ff6b35 0%,    /* Naranja coral */
              #f7931e 25%,   /* Naranja */
              #e91e63 50%,   /* Rosa magenta */
              #9c27b0 75%,   /* Púrpura */
              #673ab7 100%   /* Púrpura oscuro */
            )
          `,
          mixBlendMode: 'multiply'
        }}
      />

      {/* Capa de gradiente secundaria */}
      <div 
        ref={gradientLayer2Ref}
        className="absolute w-[280%] h-[280%] top-[-80%] left-[-40%] opacity-45"
        style={{
          background: `
            linear-gradient(45deg, 
              #ff4081 0%,    /* Rosa vibrante */
              #e040fb 30%,   /* Magenta */
              #7c4dff 60%,   /* Púrpura */
              #3f51b5 90%,   /* Azul índigo */
              #2196f3 100%   /* Azul */
            )
          `,
          mixBlendMode: 'overlay'
        }}
      />

      {/* Glare principal (destello) */}
      <div
        ref={glareRef}
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          background: 'radial-gradient(circle at 30% 40%, rgba(255,255,255,0.6), transparent 70%)',
          mixBlendMode: 'overlay'
        }}
      />

      {/* Destello secundario sutil */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          background: `
            radial-gradient(ellipse at 70% 20%, rgba(255, 107, 53, 0.3), transparent 60%),
            radial-gradient(ellipse at 25% 80%, rgba(156, 39, 176, 0.2), transparent 65%)
          `,
          mixBlendMode: 'multiply'
        }}
      />

      {/* Contenido del header */}
      <div className="relative z-20 flex flex-col items-center justify-center h-full text-center px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-gray-900 mb-6 leading-tight" data-testid="text-main-title">
            Florella
            <span className="block text-4xl md:text-5xl lg:text-6xl text-gray-800 mt-2">
              Eventos y Detalles
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-700 max-w-2xl mx-auto mb-8 leading-relaxed" data-testid="text-hero-description">
            Creamos experiencias únicas a través del arte floral. Desde bodas elegantes hasta eventos corporativos, cada detalle cuenta nuestra historia de pasión y dedicación.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={() => scrollToSection('servicios')}
              className="bg-gray-900 text-white px-8 py-4 rounded-full font-semibold hover:bg-gray-800 transition-all duration-200 shadow-xl"
              data-testid="button-explore-services"
            >
              Explorar Servicios
            </Button>
            <Button 
              onClick={() => scrollToSection('galeria')}
              variant="outline"
              className="border-2 border-gray-900 text-gray-900 px-8 py-4 rounded-full font-semibold hover:bg-gray-900 hover:text-white transition-all duration-200"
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
