import { Instagram, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-4" data-testid="text-footer-logo">Florella</h3>
            <p className="text-gray-300 mb-6 max-w-md" data-testid="text-footer-description">
              Especialistas en el arte floral, creando momentos únicos y memorables a través de la belleza natural de las flores.
            </p>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="text-gray-300 hover:text-white transition-colors duration-200"
                data-testid="link-footer-instagram"
              >
                <Instagram className="h-6 w-6" />
              </a>
              <a 
                href="#" 
                className="text-gray-300 hover:text-white transition-colors duration-200"
                data-testid="link-footer-facebook"
              >
                <Facebook className="h-6 w-6" />
              </a>
              <a 
                href="#" 
                className="text-gray-300 hover:text-white transition-colors duration-200"
                data-testid="link-footer-pinterest"
              >
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 4.237 2.636 7.855 6.356 9.312-.088-.791-.167-2.005.035-2.868.181-.78 1.172-4.97 1.172-4.97s-.299-.6-.299-1.486c0-1.39.806-2.428 1.81-2.428.853 0 1.264.64 1.264 1.408 0 .858-.546 2.14-.828 3.33-.236.995.5 1.807 1.48 1.807 1.778 0 3.144-1.874 3.144-4.58 0-2.393-1.72-4.068-4.176-4.068-2.845 0-4.516 2.135-4.516 4.34 0 .859.331 1.781.745 2.281a.3.3 0 01.069.288l-.278 1.133c-.044.183-.145.223-.334.135-1.249-.581-2.03-2.407-2.03-3.874 0-3.154 2.292-6.052 6.608-6.052 3.469 0 6.165 2.473 6.165 5.776 0 3.447-2.173 6.22-5.19 6.22-1.013 0-1.97-.527-2.297-1.155l-.624 2.378c-.226.869-.835 1.958-1.244 2.621.937.29 1.931.446 2.962.446 5.523 0 10-4.477 10-10S17.523 2 12 2z"/>
                </svg>
              </a>
            </div>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4" data-testid="text-footer-services-title">Servicios</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a href="#" className="hover:text-white transition-colors duration-200" data-testid="link-footer-bodas">
                  Bodas
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors duration-200" data-testid="link-footer-eventos">
                  Eventos
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors duration-200" data-testid="link-footer-decoracion">
                  Decoración
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors duration-200" data-testid="link-footer-talleres">
                  Talleres
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4" data-testid="text-footer-contact-title">Contacto</h4>
            <ul className="space-y-2 text-gray-300">
              <li data-testid="text-footer-phone">+34 91 123 45 67</li>
              <li data-testid="text-footer-email">hola@florella.es</li>
              <li data-testid="text-footer-address">
                Calle de las Flores, 123<br />Madrid, España
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300">
          <p data-testid="text-footer-copyright">&copy; 2024 Florella. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
