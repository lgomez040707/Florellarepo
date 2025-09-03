import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { gsap } from 'gsap';

export default function StripeHeader() {
  const gradientLayer1Ref = useRef<HTMLDivElement>(null);
  const gradientLayer2Ref = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLSpanElement>(null);
  const descriptionRef = useRef<HTMLParagraphElement>(null);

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

    // Animaciones GSAP suaves para el texto
    const timeline = gsap.timeline();
    
    if (titleRef.current) {
      timeline.fromTo(titleRef.current, 
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1.2, ease: "power2.out" }
      );
    }
    
    if (subtitleRef.current) {
      timeline.fromTo(subtitleRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1, ease: "power2.out" },
        "-=0.8"
      );
    }
    
    if (descriptionRef.current) {
      timeline.fromTo(descriptionRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1, ease: "power2.out" },
        "-=0.6"
      );
    }

    // Animación continua sutil para el título principal
    if (titleRef.current) {
      gsap.to(titleRef.current, {
        y: "-5px",
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 2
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
      {/* Capa de gradiente principal - COLORES VIVOS como las imágenes de Stripe */}
      <div 
        ref={gradientLayer1Ref}
        className="absolute w-[350%] h-[280%] top-[-40%] left-[-60%] opacity-85"
        style={{
          background: `
            linear-gradient(135deg, 
              #ff4500 0%,    /* Naranja vibrante esquina sup izq */
              #ff6347 15%,   /* Coral intenso */
              #ff1493 30%,   /* Rosa/magenta VIVO */
              #e91e63 45%,   /* Rosa intenso */
              #9c27b0 60%,   /* Púrpura vibrante */
              #8a2be2 75%,   /* Púrpura eléctrico */
              #1e90ff 90%,   /* Azul vibrante */
              #00bfff 100%   /* Cyan esquina inf der */
            )
          `,
          mixBlendMode: 'multiply'
        }}
      />

      {/* Capa de gradiente secundaria - Rosa/magenta intenso */}
      <div 
        ref={gradientLayer2Ref}
        className="absolute w-[280%] h-[220%] top-[-30%] left-[-40%] opacity-60"
        style={{
          background: `
            radial-gradient(ellipse at 25% 25%, 
              #ff4081 0%,    /* Rosa eléctrico */
              #ff1493 20%,   /* Magenta vibrante */
              #e91e63 40%,   /* Rosa intenso */
              #9c27b0 60%,   /* Púrpura */
              #8a2be2 80%,   /* Púrpura eléctrico */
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
          <h1 ref={titleRef} className="text-5xl md:text-7xl lg:text-8xl font-bold text-gray-900 mb-6 leading-tight" data-testid="text-main-title">
            Florella
            <span ref={subtitleRef} className="block text-4xl md:text-5xl lg:text-6xl text-gray-800 mt-2">
              Eventos y Detalles
            </span>
          </h1>
          <p ref={descriptionRef} className="text-lg md:text-xl text-gray-700 max-w-2xl mx-auto mb-8 leading-relaxed" data-testid="text-hero-description">
            Creamos experiencias únicas a través del arte floral. Desde bodas elegantes hasta eventos corporativos, cada detalle cuenta nuestra historia de pasión y dedicación.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={() => scrollToSection('servicios')}
              className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-4 rounded-full font-semibold hover:from-pink-600 hover:to-purple-700 hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl"
              data-testid="button-explore-services"
            >
              Explorar Servicios
            </Button>
            <Button 
              onClick={() => scrollToSection('galeria')}
              className="bg-gradient-to-r from-orange-400 to-pink-500 text-white px-8 py-4 rounded-full font-semibold hover:from-orange-500 hover:to-pink-600 hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl"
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
