import { Button } from "@/components/ui/button";

const galleryItems = [
  {
    id: "wedding-centerpiece",
    title: "Centro de Mesa Nupcial",
    subtitle: "Boda elegante",
    image: "https://images.unsplash.com/photo-1606800052052-a08af7148866?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600"
  },
  {
    id: "spring-bouquet",
    title: "Ramo Primaveral",
    subtitle: "Colección estacional",
    image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600"
  },
  {
    id: "table-setting",
    title: "Mesa de Gala",
    subtitle: "Evento corporativo",
    image: "https://images.unsplash.com/photo-1464207687429-7505649dae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600"
  },
  {
    id: "bridal-bouquet",
    title: "Ramo de Novia",
    subtitle: "Diseño clásico",
    image: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600"
  },
  {
    id: "floral-installation",
    title: "Instalación Floral",
    subtitle: "Evento de moda",
    image: "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600"
  },
  {
    id: "home-decoration",
    title: "Decoración Hogar",
    subtitle: "Diseño personalizado",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600"
  }
];

export default function GallerySection() {
  return (
    <section id="galeria" className="py-20 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4" data-testid="text-gallery-title">
            Galería de Trabajos
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-gallery-description">
            Descubre algunas de nuestras creaciones más destacadas y déjate inspirar por la belleza de nuestro trabajo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item) => (
            <div 
              key={item.id}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
              data-testid={`gallery-item-${item.id}`}
            >
              <img 
                src={item.image} 
                alt={item.title}
                className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
                data-testid={`img-gallery-${item.id}`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-xl font-semibold" data-testid={`text-gallery-title-${item.id}`}>
                    {item.title}
                  </h3>
                  <p className="text-sm opacity-90" data-testid={`text-gallery-subtitle-${item.id}`}>
                    {item.subtitle}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button 
            className="bg-primary text-primary-foreground px-8 py-4 rounded-full font-semibold hover:opacity-90 transition-opacity duration-200"
            data-testid="button-view-full-gallery"
          >
            Ver Galería Completa
          </Button>
        </div>
      </div>
    </section>
  );
}
