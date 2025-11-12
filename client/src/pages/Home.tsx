import { useState, useEffect } from "react";
import { MessageCircle, ChevronLeft, ChevronRight, Phone, MapPin, Mail, Instagram, Menu, X, Award, Clock, Users, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const WHATSAPP_NUMBER = "5535984333493";

function getWhatsAppLink(message: string = "Tenho interesse nesse produto") {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

const WHATSAPP_BASE_URL = getWhatsAppLink();

const products = [
  {
    id: 1,
    name: "Terno Slim Cinza",
    image: "https://idoxegs.sufydely.com/mv_ternos/WhatsApp%20Image%202025-11-11%20at%2010.21.33%20(1).jpeg",
  },
  {
    id: 2,
    name: "Terno Slim Bege Clássico",
    image: "http://idoxegs.sufydely.com/mv_ternos/terno_marrom.jpeg",
  },
  {
    id: 3,
    name: "Terno Slim Preto Elegante",
    image: "https://idoxegs.sufydely.com/mv_ternos/WhatsApp%20Image%202025-11-11%20at%2010.21.34.jpeg",
  },
  {
    id: 4,
    name: "Terno Slim Cinza Premium",
    image: "https://idoxegs.sufydely.com/mv_ternos/WhatsApp%20Image%202025-11-11%20at%2010.21.35.jpeg",
  },
  {
    id: 5,
    name: "Terno Slim Azul Sofisticado",
    image: "https://idoxegs.sufydely.com/mv_ternos/WhatsApp%20Image%202025-11-11%20at%2010.21.40.jpeg",
  },
  {
    id: 6,
    name: "Terno Slim Marrom Refinado",
    image: "https://idoxegs.sufydely.com/mv_ternos/terno_bege.jpeg",
  },
];

const vests = [
  {
    id: 7,
    name: "Colete Social Azul Bebê",
    image: "https://idoxegs.sufydely.com/mv_ternos/WhatsApp%20Image%202025-11-11%20at%2010.21.45.jpeg",
  },
  {
    id: 8,
    name: "Colete Social Cinza Claro Gelo",
    image: "https://idoxegs.sufydely.com/mv_ternos/WhatsApp%20Image%202025-11-11%20at%2010.21.48.jpeg",
  },
  {
    id: 9,
    name: "Colete Social Azul Royal",
    image: "https://idoxegs.sufydely.com/mv_ternos/WhatsApp%20Image%202025-11-11%20at%2010.21.50.jpeg",
  },
];

const heroImages = [
  "https://idoxegs.sufydely.com/mv_ternos/WhatsApp%20Image%202025-11-11%20at%2010.21.33%20(1).jpeg",
  "https://idoxegs.sufydely.com/mv_ternos/WhatsApp%20Image%202025-11-11%20at%2010.21.34.jpeg",
  "https://idoxegs.sufydely.com/mv_ternos/WhatsApp%20Image%202025-11-11%20at%2010.21.40.jpeg",
  "https://idoxegs.sufydely.com/mv_ternos/WhatsApp%20Image%202025-11-11%20at%2010.21.45.jpeg",
];

function ProductCard({ product }: { product: { id: number; name: string; image: string } }) {
  const whatsappMessage = `Tenho interesse nesse produto: ${product.name}\n\nFoto do produto: ${product.image}`;
  const whatsappLink = getWhatsAppLink(whatsappMessage);

  return (
    <Card className="group overflow-hidden hover-elevate" data-testid={`card-product-${product.id}`}>
      <div className="relative aspect-[3/4] overflow-hidden bg-black/5">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
          data-testid={`img-product-${product.id}`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full transition-transform duration-300 group-hover:translate-y-0">
          <h3 className="font-serif text-xl font-semibold text-white mb-4" data-testid={`text-product-name-${product.id}`}>
            {product.name}
          </h3>
          <Button
            asChild
            size="lg"
            className="w-full bg-primary hover:bg-primary/90 text-base font-semibold"
            data-testid={`button-buy-${product.id}`}
          >
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="mr-2 h-5 w-5" />
              Comprar Produto
            </a>
          </Button>
        </div>
      </div>
    </Card>
  );
}

function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-background/95 backdrop-blur-md border-b border-border" : "bg-transparent"
        }`}
        data-testid="nav-main"
      >
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-2">
              <img
                src="https://idoxegs.sufydely.com/mv_ternos/logo_mv_ternos.jpg"
                alt="VM Ternos"
                className="h-12 w-auto rounded-md"
                data-testid="img-logo"
              />
              <span className="font-serif text-xl md:text-2xl font-bold text-foreground">VM Ternos</span>
            </div>

            <div className="hidden md:flex items-center gap-8">
              <button
                onClick={() => scrollToSection("inicio")}
                className="text-foreground/80 hover:text-foreground transition-colors"
                data-testid="button-nav-inicio"
              >
                Início
              </button>
              <button
                onClick={() => scrollToSection("loja")}
                className="text-foreground/80 hover:text-foreground transition-colors"
                data-testid="button-nav-loja"
              >
                Nossa Loja
              </button>
              <button
                onClick={() => scrollToSection("ternos")}
                className="text-foreground/80 hover:text-foreground transition-colors"
                data-testid="button-nav-ternos"
              >
                Ternos
              </button>
              <button
                onClick={() => scrollToSection("coletes")}
                className="text-foreground/80 hover:text-foreground transition-colors"
                data-testid="button-nav-coletes"
              >
                Coletes
              </button>
              <button
                onClick={() => scrollToSection("medidas")}
                className="text-foreground/80 hover:text-foreground transition-colors"
                data-testid="button-nav-medidas"
              >
                Medidas
              </button>
              <button
                onClick={() => scrollToSection("sobre")}
                className="text-foreground/80 hover:text-foreground transition-colors"
                data-testid="button-nav-sobre"
              >
                Sobre
              </button>
              <Button asChild className="bg-primary" data-testid="button-nav-whatsapp">
                <a href={WHATSAPP_BASE_URL} target="_blank" rel="noopener noreferrer">
                  <img
                    src="/whatsapp.png" 
                    alt="WhatsApp"
                    className="mr-2 h-8 w-8 object-contain"
                  />
                  WhatsApp
                </a>
              </Button>
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-foreground"
              data-testid="button-mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-background/98 backdrop-blur-md md:hidden"
          data-testid="mobile-menu"
        >
          <div className="flex flex-col items-center justify-center h-full gap-8 px-6">
            <button
              onClick={() => scrollToSection("inicio")}
              className="text-2xl text-foreground/80 hover:text-foreground transition-colors"
              data-testid="button-mobile-inicio"
            >
              Início
            </button>
            <button
              onClick={() => scrollToSection("loja")}
              className="text-2xl text-foreground/80 hover:text-foreground transition-colors"
              data-testid="button-mobile-loja"
            >
              Nossa Loja
            </button>
            <button
              onClick={() => scrollToSection("ternos")}
              className="text-2xl text-foreground/80 hover:text-foreground transition-colors"
              data-testid="button-mobile-ternos"
            >
              Ternos
            </button>
            <button
              onClick={() => scrollToSection("coletes")}
              className="text-2xl text-foreground/80 hover:text-foreground transition-colors"
              data-testid="button-mobile-coletes"
            >
              Coletes
            </button>
            <button
              onClick={() => scrollToSection("medidas")}
              className="text-2xl text-foreground/80 hover:text-foreground transition-colors"
              data-testid="button-mobile-medidas"
            >
              Medidas
            </button>
            <button
              onClick={() => scrollToSection("sobre")}
              className="text-2xl text-foreground/80 hover:text-foreground transition-colors"
              data-testid="button-mobile-sobre"
            >
              Sobre
            </button>
            <Button asChild size="lg" className="bg-primary mt-4" data-testid="button-mobile-whatsapp">
              <a href={WHATSAPP_BASE_URL} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 h-5 w-5" />
                Falar no WhatsApp
              </a>
            </Button>
          </div>
        </div>
      )}
    </>
  );
}

function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroImages.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length);

  return (
    <section id="inicio" className="relative h-[90vh] overflow-hidden" data-testid="section-hero">
      {heroImages.map((image, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <img src={image} alt={`Hero ${index + 1}`} className="h-full w-full object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
        </div>
      ))}

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="container mx-auto px-6 text-center">
          <div className="mb-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 backdrop-blur-sm border border-primary/30">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-semibold text-white">+5 Anos de Excelência</span>
          </div>
          <h1
            className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 animate-in fade-in slide-in-from-bottom-4 duration-1000"
            data-testid="text-hero-title"
          >
            Elegância que<br />Transforma Momentos
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-200" data-testid="text-hero-subtitle">
            Ternos e coletes masculinos de alta qualidade que valorizam sua imagem em todas as ocasiões especiais
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
            <Button
              asChild
              size="lg"
              className="bg-primary hover:bg-primary/90 text-lg px-10 py-7 shadow-2xl hover:shadow-primary/50"
              data-testid="button-hero-whatsapp"
            >
              <a href={WHATSAPP_BASE_URL} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 h-5 w-5" />
                Fale Conosco Agora
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="text-lg px-10 py-7 bg-white/10 backdrop-blur-md border-white/30 text-white hover:bg-white/20"
              data-testid="button-hero-products"
            >
              <a href="#ternos">
                Ver Coleção
              </a>
            </Button>
          </div>
        </div>
      </div>

      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors"
        data-testid="button-carousel-prev"
      >
        <ChevronLeft className="h-6 w-6 text-white" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors"
        data-testid="button-carousel-next"
      >
        <ChevronRight className="h-6 w-6 text-white" />
      </button>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-2 rounded-full transition-all ${
              index === currentSlide ? "w-8 bg-white" : "w-2 bg-white/50"
            }`}
            data-testid={`button-carousel-dot-${index}`}
          />
        ))}
      </div>
    </section>
  );
}

function StorePresentation() {
  return (
    <section id="loja" className="py-24 bg-background" data-testid="section-store">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6" data-testid="text-store-title">
              Conheça Nossa Loja
            </h2>
            <p className="text-lg text-muted-foreground mb-6" data-testid="text-store-description">
              Localizada no coração da cidade, a VM Ternos oferece um espaço acolhedor e sofisticado para você
              encontrar o traje perfeito. Nossa equipe especializada está pronta para oferecer um atendimento
              personalizado e ajudá-lo a escolher o modelo ideal para cada ocasião.
            </p>
            <p className="text-lg text-muted-foreground mb-8">
              Com uma coleção cuidadosamente selecionada de ternos e coletes, trabalhamos com tecidos de alta
              qualidade e modelagens modernas que valorizam o corpo masculino.
            </p>
            <Button asChild className="bg-primary" data-testid="button-store-whatsapp">
              <a href={WHATSAPP_BASE_URL} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 h-4 w-4" />
                Visite Nossa Loja
              </a>
            </Button>
          </div>
          <div className="relative aspect-video rounded-lg overflow-hidden bg-black">
            <video
              controls
              className="w-full h-full object-contain"
              poster="https://idoxegs.sufydely.com/mv_ternos/Loja.jpeg"
              data-testid="video-store"
            >
              <source src="https://idoxegs.sufydely.com/mv_ternos/%234%20MV%20Ternos.mp4" type="video/mp4" />
              Seu navegador não suporta vídeos.
            </video>
          </div>
        </div>
      </div>
    </section>
  );
}

function SuitsSection() {
  return (
    <section id="ternos" className="py-24 bg-card" data-testid="section-suits">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4" data-testid="text-suits-title">
            Nossa Coleção de Ternos
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-suits-subtitle">
            Ternos slim fit de alta qualidade, perfeitos para todas as ocasiões
          </p>
        </div>

        <div className="mb-16">
          <div className="relative aspect-video max-w-4xl mx-auto rounded-lg overflow-hidden mb-8 bg-black">
            <video controls className="w-full h-full object-contain" data-testid="video-suits">
              <source src="https://idoxegs.sufydely.com/mv_ternos/video_apresentacao_ternos.mp4" type="video/mp4" />
              Seu navegador não suporta vídeos.
            </video>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

function VestsSection() {
  return (
    <section id="coletes" className="py-24 bg-background" data-testid="section-vests">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4" data-testid="text-vests-title">
            Coletes Sociais
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-vests-subtitle">
            Coletes elegantes para complementar seu visual
          </p>
        </div>

        <div className="mb-16">
          <div className="relative aspect-video max-w-4xl mx-auto rounded-lg overflow-hidden mb-8 bg-black">
            <video controls className="w-full h-full object-contain" data-testid="video-vests">
              <source src="https://idoxegs.sufydely.com/mv_ternos/video_colete.mp4" type="video/mp4" />
              Seu navegador não suporta vídeos.
            </video>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {vests.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

function MeasurementsSection() {
  return (
    <section id="medidas" className="py-24 bg-card" data-testid="section-measurements">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4" data-testid="text-measurements-title">
            Guia de Medidas
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-measurements-subtitle">
            Confira nosso guia completo de medidas para garantir o caimento perfeito
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <Card className="p-6">
            <h3 className="font-serif text-2xl font-semibold mb-4 text-center" data-testid="text-measurements-suits">
              Medidas de Ternos
            </h3>
            <div className="aspect-square relative rounded-lg overflow-hidden">
              <img
                src="https://idoxegs.sufydely.com/mv_ternos/medida.jpeg"
                alt="Tabela de Medidas - Ternos"
                className="w-full h-full object-contain"
                data-testid="img-measurements-suits"
              />
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="font-serif text-2xl font-semibold mb-4 text-center" data-testid="text-measurements-vests">
              Medidas de Coletes
            </h3>
            <div className="aspect-square relative rounded-lg overflow-hidden">
              <img
                src="https://idoxegs.sufydely.com/mv_ternos/medida_colete.jpeg"
                alt="Tabela de Medidas - Coletes"
                className="w-full h-full object-contain"
                data-testid="img-measurements-vests"
              />
            </div>
          </Card>
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-6">
            Tem dúvidas sobre as medidas? Entre em contato conosco pelo WhatsApp!
          </p>
          <Button asChild className="bg-primary" data-testid="button-measurements-whatsapp">
            <a href={WHATSAPP_BASE_URL} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="mr-2 h-4 w-4" />
              Tirar Dúvidas
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}

function BenefitsSection() {
  const benefits = [
    {
      icon: Award,
      title: "Qualidade Premium",
      description: "Ternos e coletes confeccionados com tecidos de altíssima qualidade e acabamento impecável"
    },
    {
      icon: Users,
      title: "Atendimento Personalizado",
      description: "Equipe especializada pronta para ajudar você a encontrar o traje perfeito para cada ocasião"
    },
    {
      icon: Clock,
      title: "5 Anos de Experiência",
      description: "Tradição e expertise consolidadas no mercado de alfaiataria masculina"
    },
    {
      icon: Sparkles,
      title: "Modelagem Moderna",
      description: "Cortes slim fit que valorizam o corpo masculino com elegância e sofisticação"
    }
  ];

  return (
    <section className="py-24 bg-card" data-testid="section-benefits">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4" data-testid="text-benefits-title">
            Por Que Escolher a VM Ternos?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Diferenciais que fazem da VM Ternos a melhor escolha para sua elegância
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {benefits.map((benefit, index) => (
            <Card 
              key={index} 
              className="p-8 text-center hover-elevate transition-all duration-300 group"
              data-testid={`card-benefit-${index}`}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6 group-hover:bg-primary/20 transition-colors">
                <benefit.icon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-serif text-xl font-bold mb-3" data-testid={`text-benefit-title-${index}`}>
                {benefit.title}
              </h3>
              <p className="text-muted-foreground" data-testid={`text-benefit-desc-${index}`}>
                {benefit.description}
              </p>
            </Card>
          ))}
        </div>

        <div className="text-center mt-16">
          <Button 
            asChild 
            size="lg" 
            className="bg-primary hover:bg-primary/90 text-lg px-12 py-6"
            data-testid="button-benefits-whatsapp"
          >
            <a href={WHATSAPP_BASE_URL} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="mr-2 h-5 w-5" />
              Fale com Nossos Especialistas
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="sobre" className="py-24 bg-background" data-testid="section-about">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <div className="relative aspect-square rounded-lg overflow-hidden">
            <img
              src="https://idoxegs.sufydely.com/mv_ternos/Loja.jpeg"
              alt="VM Ternos - Loja"
              className="w-full h-full object-cover"
              data-testid="img-about"
            />
          </div>

          <div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6" data-testid="text-about-title">
              Sobre a VM Ternos
            </h2>
            <div className="space-y-4 text-lg text-muted-foreground">
              <p data-testid="text-about-p1">
                Com <span className="text-primary font-semibold">+5 anos de experiência</span> no mercado de
                alfaiataria masculina, a VM Ternos consolidou-se como referência em elegância e qualidade na região.
              </p>
              <p data-testid="text-about-p2">
                Nossa missão é oferecer ternos e coletes que valorizem a imagem masculina, combinando modelagem
                moderna, tecidos premium e um atendimento personalizado que faz toda a diferença.
              </p>
              <p data-testid="text-about-p3">
                Trabalhamos com marcas renomadas e uma equipe especializada que entende as necessidades de cada
                cliente, garantindo que você encontre a peça perfeita para casamentos, eventos corporativos,
                formaturas e todas as ocasiões especiais.
              </p>
              <p data-testid="text-about-p4">
                Nossa expertise em alfaiataria, aliada ao compromisso com a satisfação do cliente, nos permite
                oferecer não apenas produtos de qualidade, mas uma experiência completa de compra.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-6">
              <div className="text-center p-6 bg-card rounded-lg">
                <div className="text-4xl font-bold text-primary font-serif mb-2" data-testid="text-about-years">
                  5+
                </div>
                <div className="text-sm text-muted-foreground">Anos no Mercado</div>
              </div>
              <div className="text-center p-6 bg-card rounded-lg">
                <div className="text-4xl font-bold text-primary font-serif mb-2" data-testid="text-about-customers">
                  1000+
                </div>
                <div className="text-sm text-muted-foreground">Clientes Satisfeitos</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-card border-t border-border py-16" data-testid="footer-main">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img
                src="https://idoxegs.sufydely.com/mv_ternos/logo_mv_ternos.jpg"
                alt="VM Ternos"
                className="h-10 w-auto rounded-md"
              />
              <span className="font-serif text-2xl font-bold">VM Ternos</span>
            </div>
            <p className="text-muted-foreground">
              Alfaiataria masculina de qualidade há +5 anos no mercado. Elegância e sofisticação para todas as
              ocasiões.
            </p>
          </div>

          <div>
            <h3 className="font-serif text-xl font-semibold mb-4" data-testid="text-footer-contact">
              Contato
            </h3>
            <a
              href={WHATSAPP_BASE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 text-lg hover:text-primary transition-colors group"
              data-testid="link-footer-whatsapp"
            >
              <div className="p-3 bg-primary rounded-full group-hover:scale-110 transition-transform">
                <Phone className="h-5 w-5 text-white" />
              </div>
              <span className="font-semibold">(35) 98433-3493</span>
            </a>
          </div>
        </div>

        <div className="pt-8 border-t border-border text-center text-muted-foreground">
          <p data-testid="text-footer-copyright">
            © {new Date().getFullYear()} VM Ternos. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}

function FloatingWhatsAppButton() {
  return (
    <a
      href={WHATSAPP_BASE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 p-0"
      data-testid="button-floating-whatsapp"
    >
      <img
        src="/whatsapp.png"
        className="h-14 w-14 object-contain animate-pulse hover:scale-110 transition-transform"
      />
    </a>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <HeroCarousel />
      <StorePresentation />
      <SuitsSection />
      <VestsSection />
      <MeasurementsSection />
      <BenefitsSection />
      <AboutSection />
      <Footer />
      <FloatingWhatsAppButton />
    </div>
  );
}
