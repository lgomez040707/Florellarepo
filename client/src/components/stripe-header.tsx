import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import * as THREE from 'three';
import { gsap } from 'gsap';

export default function StripeHeader() {
  const mountRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // --- Configuración de Three.js ---
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
    });
    renderer.setPixelRatio(window.devicePixelRatio > 1 ? 1.5 : 1);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x0a0a0f, 1);
    mount.appendChild(renderer.domElement);

    // --- Shader para el efecto Stripe (gradientes orgánicos) ---
    const vertexShader = `
      uniform float uTime;
      varying vec2 vUv;

      // Ruido Simplex para movimiento orgánico
      vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }
      float snoise(vec2 v) {
        const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
        vec2 i = floor(v + dot(v, C.yy));
        vec2 x0 = v - i + dot(i, C.xx);
        vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
        vec4 x12 = x0.xyxy + C.xxzz;
        x12.xy -= i1;
        i = mod(i, 289.0);
        vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
        vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
        m = m*m;
        m = m*m;
        vec3 x = 2.0 * fract(p * C.www) - 1.0;
        vec3 h = abs(x) - 0.5;
        vec3 ox = floor(x + 0.5);
        vec3 a0 = x - ox;
        m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
        vec3 g = (a0.xzy + h.xzy) * (1.0 - 2.0 * m.xzy);
        return dot(g, m);
      }

      void main() {
        vUv = uv;
        vec3 pos = position;
        float noise = snoise(pos.xy * 0.5 + uTime * 0.3) * 0.2;
        pos.z += noise;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `;

    const fragmentShader = `
      uniform float uTime;
      uniform vec3 colorA;
      uniform vec3 colorB;
      uniform vec3 colorC;
      varying vec2 vUv;

      vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }
      float snoise(vec2 v) {
        const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
        vec2 i = floor(v + dot(v, C.yy));
        vec2 x0 = v - i + dot(i, C.xx);
        vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
        vec4 x12 = x0.xyxy + C.xxzz;
        x12.xy -= i1;
        i = mod(i, 289.0);
        vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
        vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
        m = m*m;
        m = m*m;
        vec3 x = 2.0 * fract(p * C.www) - 1.0;
        vec3 h = abs(x) - 0.5;
        vec3 ox = floor(x + 0.5);
        vec3 a0 = x - ox;
        m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
        vec3 g = (a0.xzy + h.xzy) * (1.0 - 2.0 * m.xzy);
        return dot(g, m);
      }

      void main() {
        vec2 uv = vUv;
        float noise = snoise(uv * 3.0 + uTime * 0.2);
        vec3 color = mix(colorA, colorB, uv.y + noise * 0.3);
        color = mix(color, colorC, smoothstep(0.2, 0.8, length(uv - 0.5)) + noise * 0.2);
        gl_FragColor = vec4(color, 0.85);
      }
    `;

    // --- Colores personalizados basados en el diseño de Florella ---
    const uniforms = {
      uTime: { value: 0 },
      colorA: { value: new THREE.Color(0xE91E63) }, // Rosa principal
      colorB: { value: new THREE.Color(0x9C27B0) }, // Púrpura secundario
      colorC: { value: new THREE.Color(0x2196F3) }, // Azul
    };

    const geometry = new THREE.PlaneGeometry(6, 6, 64, 64);
    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms,
      transparent: true,
    });

    const plane = new THREE.Mesh(geometry, material);
    scene.add(plane);

    // --- Efecto "glare" (destello sutil como Stripe) ---
    const glare = glareRef.current;
    if (glare) {
      gsap.to(glare, {
        backgroundPosition: "100% 100%",
        duration: 15,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }

    // --- Animación ---
    const clock = new THREE.Clock();
    const animate = () => {
      uniforms.uTime.value += clock.getDelta();
      plane.rotation.x = Math.sin(uniforms.uTime.value * 0.5) * 0.05;
      plane.rotation.y = Math.cos(uniforms.uTime.value * 0.3) * 0.05;
      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    };
    animate();

    // --- Ajuste al redimensionar la ventana ---
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", handleResize);

    // --- Limpieza al desmontar ---
    return () => {
      window.removeEventListener("resize", handleResize);
      if (mount && renderer.domElement && mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
      renderer.dispose();
      geometry.dispose();
      material.dispose();
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="inicio" className="relative w-full h-screen overflow-hidden bg-[#0a0a0f]">
      {/* Canvas de Three.js (animación) */}
      <div ref={mountRef} className="absolute inset-0 z-0" />

      {/* Efecto glare (destello) */}
      <div
        ref={glareRef}
        className="absolute inset-0 z-10 opacity-30 pointer-events-none"
        style={{
          background: `
            radial-gradient(60% 40% at 20% 40%, rgba(233, 30, 99, 0.4), transparent 70%),
            linear-gradient(135deg,
              rgba(156, 39, 176, 0.1) 0%,
              rgba(233, 30, 99, 0.2) 50%,
              rgba(33, 150, 243, 0.15) 100%
            )
          `,
        }}
      />

      {/* Contenido */}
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
