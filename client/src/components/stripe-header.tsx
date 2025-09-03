import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { gsap } from 'gsap';

export default function StripeHeader() {
  const gradientLayer1Ref = useRef<HTMLDivElement>(null);
  const gradientLayer2Ref = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Animaciones GSAP - Movimiento diagonal como Stripe (sup izq a inf der)
    if (gradientLayer1Ref.current) {
      gsap.to(gradientLayer1Ref.current, {
        x: "25%",
        y: "20%", 
        rotation: 15,
        duration: 18,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    }

    if (gradientLayer2Ref.current) {
      gsap.to(gradientLayer2Ref.current, {
        x: "-15%",
        y: "-10%",
        rotation: -20,
        duration: 22,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    }

    // Animación del glare (destello sutil)
    if (glareRef.current) {
      gsap.to(glareRef.current, {
        x: "10%",
        y: "15%",
        duration: 20,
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
    <section id="inicio" className="relative w-full h-screen overflow-hidden bg-white">
      {/* Capa de gradiente principal - Gradientes suaves (diagonal superior izq a inferior der) */}
      <div 
        ref={gradientLayer1Ref}
        className="absolute w-[280%] h-[220%] top-[-20%] left-[-40%] opacity-60"
        style={{
          background: `
            linear-gradient(135deg, 
              #ffb366 0%,    /* Naranja suave esquina sup izq */
              #ff9a9e 20%,   /* Coral suave */
              #fad0c4 40%,   /* Rosa pastel */
              #e2b8ff 60%,   /* Púrpura pastel */
              #c7a8ff 80%,   /* Lavanda */
              #b8c6ff 100%   /* Azul pastel esquina inf der */
            )
          `,
          mixBlendMode: 'multiply'
        }}
      />

      {/* Capa de gradiente secundaria - Complemento sutil */}
      <div 
        ref={gradientLayer2Ref}
        className="absolute w-[200%] h-[180%] top-[-15%] left-[-25%] opacity-30"
        style={{
          background: `
            radial-gradient(ellipse at 25% 25%, 
              #ffecd2 0%,
              #fcb69f 30%,
              #ffecd2 60%,
              transparent 100%
            )
          `,
          mixBlendMode: 'overlay'
        }}
      />

      {/* Glare principal (destello como Stripe) */}
      <div
        ref={glareRef}
        className="absolute inset-0 pointer-events-none opacity-25"
        style={{
          background: 'radial-gradient(circle at 30% 35%, rgba(255,255,255,0.4), transparent 70%)',
          mixBlendMode: 'overlay'
        }}
      />

      {/* Destello secundario sutil */}
      <div
        className="absolute inset-0 pointer-events-none opacity-15"
        style={{
          background: `
            radial-gradient(ellipse at 70% 15%, rgba(255, 255, 255, 0.3), transparent 65%),
            radial-gradient(ellipse at 20% 85%, rgba(255, 255, 255, 0.2), transparent 75%)
          `,
          mixBlendMode: 'overlay'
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
