import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Building, Palette, Leaf, Home, GraduationCap, ArrowRight } from "lucide-react";

const services = [
  {
    id: "bodas",
    icon: Heart,
    title: "Bodas",
    description: "Diseños únicos para el día más especial. Ramos de novia, decoración floral y centros de mesa que reflejan vuestra historia de amor.",
    image: "https://images.unsplash.com/photo-1606800052052-a08af7148866?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
  },
  {
    id: "corporativos",
    icon: Building,
    title: "Eventos Corporativos",
    description: "Ambientación profesional y elegante para eventos empresariales, conferencias y celebraciones corporativas.",
    image: "https://images.unsplash.com/photo-1478146896981-b80fe463b330?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
  },
  {
    id: "personalizados",
    icon: Palette,
    title: "Arreglos Personalizados",
    description: "Creaciones únicas adaptadas a tus gustos y necesidades. Cada arreglo cuenta una historia especial.",
    image: "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
  },
  {
    id: "estacionales",
    icon: Leaf,
    title: "Ramos Estacionales",
    description: "Ramos frescos que capturan la esencia de cada estación con flores de temporada cuidadosamente seleccionadas.",
    image: "https://images.unsplash.com/photo-1487070183336-b863922373d4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
  },
  {
    id: "hogar",
    icon: Home,
    title: "Decoración del Hogar",
    description: "Transforma tu espacio con arreglos florales que aportan vida, color y frescura a cada rincón de tu hogar.",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600"
  },
  {
    id: "talleres",
    icon: GraduationCap,
    title: "Talleres de Floristería",
    description: "Aprende el arte de la floristería con nuestros talleres especializados, desde técnicas básicas hasta diseños avanzados.",
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
  }
];

export default function ServicesSection() {
  return (
    <section id="servicios" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4" data-testid="text-services-title">
            Nuestros Servicios
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-services-description">
            Ofrecemos una gama completa de servicios florales para hacer de cada momento una experiencia memorable.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            const IconComponent = service.icon;
            return (
              <Card 
                key={service.id}
                className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                data-testid={`card-service-${service.id}`}
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                    data-testid={`img-service-${service.id}`}
                  />
                </div>
                <CardContent className="p-8">
                  <div className="flex items-center mb-4">
                    <IconComponent className="text-primary text-2xl mr-3 h-6 w-6" />
                    <h3 className="text-2xl font-semibold text-foreground" data-testid={`text-service-title-${service.id}`}>
                      {service.title}
                    </h3>
                  </div>
                  <p className="text-muted-foreground mb-6" data-testid={`text-service-description-${service.id}`}>
                    {service.description}
                  </p>
                  <Button 
                    variant="ghost"
                    className="text-primary font-semibold hover:text-primary/80 transition-colors duration-200 p-0"
                    data-testid={`button-service-more-${service.id}`}
                  >
                    Ver más <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
