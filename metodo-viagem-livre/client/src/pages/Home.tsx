import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { 
  Check, 
  Play, 
  Star, 
  Shield, 
  Clock, 
  MessageCircle,
  Plane,
  MapPin,
  CreditCard,
  FileText,
  Users,
  Award,
  ChevronRight,
  X
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

// Image URLs
const IMAGES = {
  henrique_profile: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663313154974/wCkXYMeMlUtwqGxw.JPG",
  torre_eiffel: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663313154974/aXPrfnHLtwcHzFcK.JPG",
  paisagem: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663313154974/OjsxebluWZUcEkUy.JPG",
  lifestyle: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663313154974/HKnXfsoWMbgkScQP.JPG",
  // Generated high-quality images
  hero_beach: "https://private-us-east-1.manuscdn.com/sessionFile/xgjTcd4Qf2KsWDUHQtCLXP/sandbox/4GqoaiOoc5LrlNAbShE9XE-img-1_1770142302000_na1fn_aGVyby10cmF2ZWwtZnJlZWRvbQ.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUveGdqVGNkNFFmMktzV0RVSFF0Q0xYUC9zYW5kYm94LzRHcW9haU9vYzVMcmxOQWJTaEU5WEUtaW1nLTFfMTc3MDE0MjMwMjAwMF9uYTFmbl9hR1Z5YnkxMGNtRjJaV3d0Wm5KbFpXUnZiUS5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=kPfvMVPe6IE3I4H2hVcy56BIJmjvozk~tsNRoL8gD7Ya6gWNunCf5k9HtmDCN9eMzvFml9RJLhRdNEdCySAeIBIvtuYjpaJwreJ0ch7hrkZlIVvViN~UVl6TWWU3Uaithy2hgristeQlE8NjtgQ36~iVXih6XACLTz8D2QB7T~jiTsUbpLs99VSZuEPIxMJOYGEta0TVNXOW6ltM~RUGweTjRwG9ENWEXT~j1KRotOKUvGPSY5Qxbb73fwhgWwTpw6zoKXz5Ti0hNNwX1p0jQF~4i-y0ljFsoAWf5tjTRb~chEQ5MPDSPfe7SnBURRBm9SL~YMh3vBQxxAWzgRzIwQ__",
  paris_family: "https://private-us-east-1.manuscdn.com/sessionFile/xgjTcd4Qf2KsWDUHQtCLXP/sandbox/4GqoaiOoc5LrlNAbShE9XE-img-2_1770142309000_na1fn_cGFyaXMtZWlmZmVsLWRyZWFt.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUveGdqVGNkNFFmMktzV0RVSFF0Q0xYUC9zYW5kYm94LzRHcW9haU9vYzVMcmxOQWJTaEU5WEUtaW1nLTJfMTc3MDE0MjMwOTAwMF9uYTFmbl9jR0Z5YVhNdFpXbG1abVZzTFdSeVpXRnQucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=qMbGvxvBK9fXAJj5tq7uGPycl~6xhj0RHuj9rrH1HqajzEqD~NgreXjLnDcpmYtVU-fCAu1XCyrUP65Tctm3hjp85gwgcwxA7g72l~sGoeslXDIqpZrmkTtATTcb1cixMRZXXhZf72AvW8hcslmWtzaGWTBCHQdxcC4ktlXQxzHGRLRb7t7PP5qyT4kmHuySEKUmnlGo6Ar6PKSjMBns-GZImDTGF06BHQVrkF3gBTRG-y31A6QMtU3IcPVjITNSDyz0yYu394-91ZF0laU1CCgZIswYbZA~fHqUqtryyQJi13H-Ri0liWNHdnGGDG9SWj8Swl6T4RHg0X0aUPyH5w__",
  airplane_clouds: "https://private-us-east-1.manuscdn.com/sessionFile/xgjTcd4Qf2KsWDUHQtCLXP/sandbox/4GqoaiOoc5LrlNAbShE9XE-img-3_1770142303000_na1fn_YWlycGxhbmUtd2luZG93LWNsb3Vkcw.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUveGdqVGNkNFFmMktzV0RVSFF0Q0xYUC9zYW5kYm94LzRHcW9haU9vYzVMcmxOQWJTaEU5WEUtaW1nLTNfMTc3MDE0MjMwMzAwMF9uYTFmbl9ZV2x5Y0d4aGJtVXRkMmx1Wkc5M0xXTnNiM1ZrY3cucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=AHNZs9QkUoC0tBkO2DQBIncCKTl~Na8vfw0PDnK~jCud~G5d~cQLj4tX6CJ6bLkc3LEU~EdkVzQyro3KQQeiexxCVciUY-4kI2Xg8WcFqiYE-BQ2e7lnxIOQFPOv59s32MfRgyDVLY3ygkcqEkIHxU-zGh6EDCoLLtxDvHYXNGOQfpfj5g0A6NQN4VSkJo9WR-0aXQYOK0So6ojcm47w5qwMcapFSUpboCCcT3nmJhZBU~jLl-Sxqvqd-bNYd3LXe8zuX-a42UWohGxEvaHMwYYx~o8mNiR3P~QNJAFM-MNixlt2Zk8MR4W3ZthanjYrjDgWizfUItw5vM9R3AYwaA__",
  travel_desk: "https://private-us-east-1.manuscdn.com/sessionFile/xgjTcd4Qf2KsWDUHQtCLXP/sandbox/4GqoaiOoc5LrlNAbShE9XE-img-4_1770142299000_na1fn_dHJhdmVsLXBsYW5uaW5nLWRlc2s.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUveGdqVGNkNFFmMktzV0RVSFF0Q0xYUC9zYW5kYm94LzRHcW9haU9vYzVMcmxOQWJTaEU5WEUtaW1nLTRfMTc3MDE0MjI5OTAwMF9uYTFmbl9kSEpoZG1Wc0xYQnNZVzV1YVc1bkxXUmxjMnMucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=JTDaONtZiGahNn~V6oKqiy5T2ec406O2fDmP4tosxQ0uEYEx7-n3z-7VN59WA5I2Dhv0I5bftFGcjruMNEu-H5NmwkKVsZeRWkHh2UGDuBMd7zcsKAN9zdBwu4E-B4YkoixVk0ULxwv-gvVcmE1LnDoLyAGA02p~Vi3zEtPCHBFcAelnp3gBVugiJhkBcV31HSh1BQkOczjSj6LmxA-20DwLCpJ3NUMXh9iVqFgQxvQBHZaAHWjQY1bMvjuveYnsr3UG4bWp8d-HSsmzPDwfA2dol17vp4CAwv3m2XvTeBOdnxRqEV~YOOaf4kutSjHNK0lktfTToS1HTqO0YudPZQ__",
};

const CHECKOUT_URL = "https://chk.eduzz.com/D0RA1ZYA9Y";

// Animation hook for fade-in on scroll
function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isInView };
}

// Section wrapper with animation
function Section({ 
  children, 
  className = "", 
  id = "",
  bg = "default" 
}: { 
  children: React.ReactNode; 
  className?: string;
  id?: string;
  bg?: "default" | "white" | "green";
}) {
  const { ref, isInView } = useInView();
  
  const bgClass = bg === "white" 
    ? "bg-white" 
    : bg === "green" 
    ? "bg-primary text-primary-foreground" 
    : "bg-background";
  
  return (
    <section 
      ref={ref}
      id={id}
      className={`section-padding ${bgClass} ${className} ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}
    >
      <div className="container">
        {children}
      </div>
    </section>
  );
}

// CTA Button component
function CTAButton({ 
  children, 
  className = "",
  size = "default"
}: { 
  children: React.ReactNode; 
  className?: string;
  size?: "default" | "large";
}) {
  const sizeClass = size === "large" 
    ? "py-5 px-10 text-lg" 
    : "py-4 px-8 text-base";
    
  return (
    <a 
      href={CHECKOUT_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-block btn-cta ${sizeClass} ${className}`}
    >
      {children}
    </a>
  );
}

// SEÇÃO 1: Hero
function HeroSection() {
  return (
    <section className="min-h-[90vh] flex items-center relative overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img 
          src={IMAGES.hero_beach}
          alt="Praia paradisíaca"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/70 to-primary/90" />
      </div>
      
      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-48 h-48 bg-white/5 rounded-full blur-3xl" />
      
      <div className="container py-24 md:py-32 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/20 text-white px-4 py-2 rounded-full text-sm font-medium mb-8 backdrop-blur-sm">
            <Users className="w-4 h-4" />
            <span>+800 famílias já viajando</span>
          </div>
          
          {/* Headline */}
          <h1 className="heading-xl mb-6 leading-tight text-white">
            O Método Simples e Seguro Para{" "}
            <span className="text-accent">Viajar o Mundo</span>{" "}
            Gastando Até 87% Menos
          </h1>
          
          {/* Subheadline */}
          <p className="text-body text-white/90 max-w-2xl mx-auto mb-10">
            O único sistema completo que te ensina a transformar seus gastos do dia a dia 
            em viagens inesquecíveis — com ou sem milhas, sem enrolação, e sem precisar 
            ser expert em nada.
          </p>
          
          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <CTAButton size="large">
              Quero Minha Liberdade de Viajar
              <ChevronRight className="inline w-5 h-5 ml-2" />
            </CTAButton>
          </div>
          
          {/* Trust badges */}
          <div className="flex flex-wrap justify-center gap-6 text-sm text-white/80">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-accent" />
              <span>Garantia de 30 dias</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-accent" />
              <span>Acesso imediato</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-accent" />
              <span>Pagamento seguro</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// SEÇÃO 2: VSL
function VSLSection() {
  return (
    <Section bg="white" id="vsl">
      <div className="max-w-4xl mx-auto">
        {/* VSL Placeholder */}
        <div className="relative aspect-video bg-primary/5 rounded-2xl overflow-hidden card-elevated">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center mx-auto mb-4 cursor-pointer hover:scale-105 transition-transform">
                <Play className="w-8 h-8 text-white ml-1" />
              </div>
              <p className="text-muted-foreground">Assista o vídeo e descubra como viajar mais gastando menos</p>
            </div>
          </div>
          {/* Background image */}
          <img 
            src={IMAGES.paisagem}
            alt="Viagem"
            className="absolute inset-0 w-full h-full object-cover opacity-20"
          />
        </div>
      </div>
    </Section>
  );
}

// SEÇÃO 3: Prova Social
function TestimonialsSection() {
  const testimonials = [
    {
      name: "Hélio A.",
      quote: "Aprendi muito mais do que eu imaginava e vou aplicar as estratégias para acumular mais milhas. Imagino que a viagem de julho/2025 para os EUA já será muito mais barata.",
      highlight: "Viagem para EUA mais barata"
    },
    {
      name: "Vivian V.",
      quote: "Animadíssima para colocar tudo em prática. Henrique, você é nota 1000. Super claro, atencioso e paciente. Gratidão!",
      highlight: "Nota 1000"
    },
    {
      name: "Léo O.",
      quote: "Muito proveitosa, com muitas informações importantes sobre esse complexo mundo dos pontos e milhas. Foi muito objetivo em suas explicações.",
      highlight: "Muito objetivo"
    },
    {
      name: "Ricardo",
      quote: "Obrigado pelo ótimo papo. Obrigado por adaptar o conteúdo à minha realidade e pensar como consigo me beneficiar sem fugir muito dos hábitos.",
      highlight: "Conteúdo personalizado"
    },
    {
      name: "Carlos H.",
      quote: "Aula muito boa, abriu nosso olhar para as possibilidades de compra com acúmulo bem mais rápido em um volume bem maior.",
      highlight: "Acúmulo mais rápido"
    },
    {
      name: "Miguel T.",
      quote: "Muito boa a aula e me ajudou a entender melhor sobre o acúmulo de pontos e milhas. Obrigado, Henrique!",
      highlight: "Entendimento claro"
    }
  ];

  return (
    <Section id="depoimentos">
      <div className="text-center mb-12">
        <h2 className="heading-lg mb-4">
          Mais de 800 Famílias Já Saíram do Sonho Para a Realidade
        </h2>
        <p className="text-body text-muted-foreground max-w-2xl mx-auto">
          Veja o que elas conseguiram aplicando o método:
        </p>
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {testimonials.map((t, i) => (
          <Card key={i} className="card-elevated border-0">
            <CardContent className="p-6">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-body mb-4 italic">"{t.quote}"</p>
              <div className="flex items-center justify-between">
                <span className="font-semibold text-primary">{t.name}</span>
                <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                  {t.highlight}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      
      {/* Video testimonials placeholder */}
      <div className="mt-12 grid md:grid-cols-2 gap-6">
        <Card className="card-elevated border-0 overflow-hidden">
          <div className="aspect-video bg-primary/5 flex items-center justify-center relative">
            <div className="text-center z-10">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-2 cursor-pointer hover:scale-105 transition-transform">
                <Play className="w-6 h-6 text-white ml-1" />
              </div>
              <p className="text-sm text-muted-foreground">Depoimento em vídeo - Denilson</p>
            </div>
          </div>
        </Card>
        <Card className="card-elevated border-0 overflow-hidden">
          <div className="aspect-video bg-primary/5 flex items-center justify-center relative">
            <div className="text-center z-10">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-2 cursor-pointer hover:scale-105 transition-transform">
                <Play className="w-6 h-6 text-white ml-1" />
              </div>
              <p className="text-sm text-muted-foreground">Depoimento em vídeo</p>
            </div>
          </div>
        </Card>
      </div>
    </Section>
  );
}

// SEÇÃO 4: Dores
function PainPointsSection() {
  const pains = [
    {
      title: "Tá tudo tão caro que parece impossível",
      description: "Você abre o Google Flights, vê aquela passagem por R$ 5.000 e pensa: \"Não é pra mim. Vou ter que esperar mais uns anos.\" E lá se vai mais um ano sem viajar, enquanto você vê todo mundo postando foto em Paris.",
      icon: CreditCard
    },
    {
      title: "Tenho medo de fazer besteira",
      description: "Você até tenta pesquisar sobre milhas, mas parece que todo mundo fala grego. \"Transferir pontos? Programa de fidelidade? Taxa de emissão?\" No fim, você desiste com medo de perder dinheiro fazendo algo errado.",
      icon: Shield
    },
    {
      title: "Não tenho tempo pra virar especialista nisso",
      description: "Você tem trabalho, família, contas pra pagar. A ideia de ter que estudar por meses só pra economizar em UMA viagem parece inviável. Então você continua pagando caro (quando viaja) ou simplesmente não viaja.",
      icon: Clock
    }
  ];

  return (
    <Section bg="white">
      <div className="text-center mb-12">
        <h2 className="heading-lg mb-4">Você Já Se Sentiu Assim?</h2>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8">
        {pains.map((pain, i) => (
          <Card key={i} className="border-2 border-primary/10 bg-background">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                <pain.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="heading-md mb-3">{pain.title}</h3>
              <p className="text-muted-foreground">{pain.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
}

// SEÇÃO 5: História e Guia
function StorySection() {
  return (
    <Section id="historia">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="heading-lg mb-4">
            Viajar Não Deveria Ser Um Labirinto
          </h2>
          <p className="text-xl text-muted-foreground italic">
            (Mas fizeram você acreditar que é.)
          </p>
        </div>
        
        <div className="prose prose-lg max-w-none text-body space-y-6">
          <p>
            Eu sei exatamente como você se sente. Você vê aquelas fotos no Instagram — 
            pessoas comuns conhecendo a Europa, curtindo praias paradisíacas, realizando 
            sonhos — e se pergunta: <em>"Como elas conseguem?"</em>
          </p>
          
          <p>
            A verdade é que a indústria de viagens criou um <strong>labirinto proposital</strong>. 
            Programas de fidelidade que mudam as regras do dia pra noite. Taxas escondidas 
            que aparecem só no final. Sites de passagem que te fazem acreditar que aquele 
            é o "melhor preço" (spoiler: não é).
          </p>
          
          <p className="text-xl font-semibold text-primary">
            A maioria desiste. Não por falta de vontade, mas porque o sistema foi feito 
            pra te fazer desistir.
          </p>
        </div>
        
        {/* Henrique's story */}
        <div className="mt-16 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img 
              src={IMAGES.paris_family}
              alt="Família brasileira na Torre Eiffel"
              className="rounded-2xl card-elevated w-full"
            />
          </div>
          <div className="space-y-6">
            <h3 className="heading-md">A Minha História</h3>
            <p className="text-body">
              Quando criança, eu sonhava em fazer uma viagem de avião. Só isso. Ir pro 
              Rio de Janeiro. Mas não tinha dinheiro. Cresci achando que viajar era coisa de rico.
            </p>
            <p className="text-body">
              Foi aí que eu decidi: <strong>ou eu descobria o segredo, ou ia passar a vida 
              inteira só sonhando.</strong>
            </p>
            <p className="text-body">
              Investi anos estudando, testando, errando. E eventualmente, <strong>mapeei 
              a saída do labirinto.</strong> Foi assim que realizei o sonho da minha mãe 
              de conhecer a Torre Eiffel.
            </p>
          </div>
        </div>
        
        {/* About Henrique */}
        <div className="mt-16 bg-white rounded-2xl p-8 md:p-12 card-elevated">
          <div className="grid md:grid-cols-3 gap-8 items-center">
            <div className="md:col-span-1">
              <img 
                src={IMAGES.henrique_profile}
                alt="Henrique"
                className="rounded-2xl w-full max-w-[280px] mx-auto"
              />
            </div>
            <div className="md:col-span-2 space-y-4">
              <h3 className="heading-lg">Olá, eu sou Henrique.</h3>
              <p className="text-xl text-primary font-semibold">
                E minha missão é te tirar do labirinto.
              </p>
              <p className="text-body">
                Eu não vou te prometer que você vai viajar de graça ou que em 30 dias 
                você estará na Europa. Isso é balela.
              </p>
              <p className="text-body">
                Mas eu VOU te ensinar o caminho real, estratégico e seguro para você 
                economizar até 87% nas suas viagens — e finalmente realizar aquele 
                sonho que você vem adiando.
              </p>
              <p className="text-body font-semibold">
                Foi assim que nasceu o...
              </p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

// SEÇÃO 6: Apresentação do Produto
function ProductSection() {
  return (
    <Section bg="green" id="metodo">
      <div className="text-center max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
          MÉTODO VIAGEM LIVRE
        </h2>
        <p className="text-xl md:text-2xl opacity-90 mb-8">
          O sistema completo para você viajar mais, gastando menos — com ou sem milhas.
        </p>
        <div className="bg-white/10 rounded-xl p-6 md:p-8 backdrop-blur-sm">
          <p className="text-lg md:text-xl">
            <strong>O Viagem Livre NÃO é mais um "curso de milhas".</strong>
          </p>
          <p className="mt-4 opacity-90">
            É um método completo de viagem inteligente. Um passo a passo que te ensina 
            a dominar TODAS as etapas de uma viagem — do planejamento à execução — 
            para que você tenha <strong>liberdade de viajar pra onde quiser, gastando 
            até 87% menos.</strong>
          </p>
        </div>
      </div>
    </Section>
  );
}

// SEÇÃO 7: Entregáveis
function DeliverablesSection() {
  return (
    <Section bg="white" id="entregaveis">
      <div className="text-center mb-12">
        <h2 className="heading-lg mb-4">
          O Que Você Recebe ao Entrar no Método Viagem Livre
        </h2>
      </div>
      
      <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {/* Acesso Vitalício */}
        <Card className="card-elevated border-0 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-primary" />
          <CardContent className="p-8">
            <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
              <Award className="w-7 h-7 text-primary" />
            </div>
            <h3 className="heading-md mb-4">1. Acesso Vitalício ao Programa Guiado</h3>
            <ul className="space-y-3 text-body">
              <li className="flex gap-3">
                <Check className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                <span><strong>6 módulos completos</strong> organizados em sequência lógica</span>
              </li>
              <li className="flex gap-3">
                <Check className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                <span><strong>Videoaulas práticas</strong> — você assiste, aprende e aplica</span>
              </li>
              <li className="flex gap-3">
                <Check className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                <span><strong>Materiais de apoio</strong> embaixo de cada aula (planilhas, checklists, PDFs)</span>
              </li>
              <li className="flex gap-3">
                <Check className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                <span><strong>100% disponível no primeiro dia</strong> — sem módulos trancados</span>
              </li>
            </ul>
            <div className="mt-6 p-4 bg-primary/5 rounded-lg">
              <p className="text-sm font-medium text-primary">
                Uma vez dentro, você está dentro pra sempre.
              </p>
            </div>
          </CardContent>
        </Card>
        
        {/* Acompanhamento */}
        <Card className="card-elevated border-0 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-accent" />
          <CardContent className="p-8">
            <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-6">
              <Users className="w-7 h-7 text-accent" />
            </div>
            <h3 className="heading-md mb-4">2. 12 Meses de Acompanhamento Ativo</h3>
            <ul className="space-y-3 text-body">
              <li className="flex gap-3">
                <Check className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                <span><strong>Lives Mensais</strong> — tiro dúvidas ao vivo e simulo viagens com você</span>
              </li>
              <li className="flex gap-3">
                <Check className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                <span><strong>Grupo de Alertas Exclusivo</strong> — promoções relâmpago em primeira mão</span>
              </li>
              <li className="flex gap-3">
                <Check className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                <span><strong>Bônus de transferência</strong> e oportunidades que só quem tá "por dentro" descobre</span>
              </li>
            </ul>
            <div className="mt-6 p-4 bg-accent/5 rounded-lg">
              <p className="text-sm font-medium text-accent">
                Enquanto os outros descobrem tarde, você já está aproveitando.
              </p>
            </div>
          </CardContent>
        </Card>
        
        {/* Suporte */}
        <Card className="card-elevated border-0 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-primary" />
          <CardContent className="p-8">
            <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
              <MessageCircle className="w-7 h-7 text-primary" />
            </div>
            <h3 className="heading-md mb-4">3. Suporte Individual Direto</h3>
            <ul className="space-y-3 text-body">
              <li className="flex gap-3">
                <Check className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                <span><strong>WhatsApp pessoal</strong> — Não é bot. Não é equipe. Sou EU que respondo.</span>
              </li>
              <li className="flex gap-3">
                <Check className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                <span><strong>Comentários nas aulas</strong> — dúvida específica? Pergunta ali.</span>
              </li>
              <li className="flex gap-3">
                <Check className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                <span><strong>E-mail</strong> — todas as formas funcionam.</span>
              </li>
            </ul>
            <div className="mt-6 p-4 bg-primary/5 rounded-lg">
              <p className="text-sm font-medium text-primary">
                Se você travar, eu estou ali pra te ajudar.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </Section>
  );
}

// SEÇÃO 8: Módulos
function ModulesSection() {
  const modules = [
    {
      number: "01",
      title: "O Fim da Confusão — Seu Plano de Viagem",
      description: "O passo a passo inicial pra sair do ZERO, definir seu perfil de viajante e criar um plano de ação claro.",
      result: "Você sai da paralisia e cria seu primeiro roteiro com clareza total."
    },
    {
      number: "02",
      title: "Acúmulo Inteligente — A Fábrica de Pontos",
      description: "Como transformar seus gastos do dia a dia em pontos, estratégias com e sem cartão de crédito.",
      result: "Você começa a acumular pontos automaticamente sem gastar 1 real a mais."
    },
    {
      number: "03",
      title: "Milhas Sem Segredos — Do Acúmulo à Emissão",
      description: "O guia dos programas de fidelidade, como transferir com bônus e evitar taxas escondidas.",
      result: "Você domina milhas de verdade e economiza milhares em passagens."
    },
    {
      number: "04",
      title: "Passagens Aéreas — O Segredo dos Viajantes",
      description: "Como encontrar passagens com até 87% de desconto e ferramentas que as companhias não querem que você conheça.",
      result: "Você nunca mais paga preço cheio em passagem aérea."
    },
    {
      number: "05",
      title: "Hospedagem e Roteiro — Conforto e Economia",
      description: "Como reservar hotéis de qualidade pagando pouco (ou nada) e montar roteiros inteligentes.",
      result: "Você monta roteiros profissionais e economiza até 70% em hospedagem."
    },
    {
      number: "06",
      title: "A Viagem na Prática — Dicas de Ouro",
      description: "Seguro viagem, chip de internet, câmbio, mala e tudo que você precisa saber.",
      result: "Sua viagem é perfeita do início ao fim — sem perrengue."
    }
  ];

  return (
    <Section id="modulos">
      <div className="text-center mb-12">
        <h2 className="heading-lg mb-4">
          O Caminho Completo da Sua Liberdade de Viajar
        </h2>
        <p className="text-body text-muted-foreground max-w-2xl mx-auto">
          6 módulos estruturados que te levam do zero à viagem perfeita
        </p>
      </div>
      
      <div className="max-w-4xl mx-auto space-y-6">
        {modules.map((mod, i) => (
          <Card key={i} className="card-elevated border-0 overflow-hidden">
            <CardContent className="p-0">
              <div className="grid md:grid-cols-[100px_1fr] gap-0">
                <div className="bg-primary text-primary-foreground p-6 flex items-center justify-center">
                  <span className="text-4xl font-bold">{mod.number}</span>
                </div>
                <div className="p-6">
                  <h3 className="heading-md mb-2">{mod.title}</h3>
                  <p className="text-muted-foreground mb-4">{mod.description}</p>
                  <div className="flex items-start gap-2 text-primary">
                    <Check className="w-5 h-5 flex-shrink-0 mt-0.5" />
                    <span className="font-medium">{mod.result}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
}

// SEÇÃO 9: Bônus
function BonusSection() {
  const bonuses = [
    {
      title: "Lista Curada dos 5 Melhores Cartões para Iniciantes",
      objection: "Não tenho cartão de crédito bom e não sei qual pedir.",
      items: [
        "Os 5 melhores cartões SEM ANUIDADE para acumular pontos",
        "Qual pedir primeiro (e em que ordem pedir os próximos)",
        "Como evitar o erro fatal de pedir o cartão errado"
      ],
      icon: CreditCard
    },
    {
      title: "Guia Completo de 10 Destinos Inteligentes",
      objection: "Não sei pra onde ir primeiro e tenho medo de escolher errado.",
      items: [
        "Melhor época pra ir (baixa temporada = economia de até 60%)",
        "Quanto levar de dinheiro (orçamento realista)",
        "Roteiro pronto dia a dia para cada destino"
      ],
      destinations: "Buenos Aires, Lisboa, Miami, Santiago, Cancún, Punta Cana, Orlando, Nova York, Amsterdã, Paris",
      icon: MapPin
    },
    {
      title: "Kit Completo de Ferramentas do Viajante",
      objection: "Não sei como me organizar e tenho medo de esquecer algo importante.",
      items: [
        "Planilha de controle de pontos (nunca mais perca pontos vencidos)",
        "Checklist de viagem com 104 itens organizados",
        "Planilha de orçamento (quanto você REALMENTE vai gastar)",
        "Template de roteiro dia a dia (personalizável)"
      ],
      icon: FileText
    }
  ];

  return (
    <Section bg="white" id="bonus">
      <div className="text-center mb-12">
        <h2 className="heading-lg mb-4">
          Ao Entrar Hoje, Você Ainda Leva 3 Bônus Exclusivos
        </h2>
        <p className="text-body text-muted-foreground">
          Que sozinhos já valem o investimento
        </p>
      </div>
      
      <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {bonuses.map((bonus, i) => (
          <Card key={i} className="border-2 border-accent/20 bg-background relative">
            <div className="absolute -top-4 left-6">
              <span className="bg-accent text-white text-sm font-bold px-4 py-1 rounded-full">
                BÔNUS {i + 1}
              </span>
            </div>
            <CardContent className="p-6 pt-8">
              <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-4">
                <bonus.icon className="w-6 h-6 text-accent" />
              </div>
              <h3 className="heading-md mb-3">{bonus.title}</h3>
              <p className="text-sm text-muted-foreground mb-4 italic">
                Objeção que quebra: "{bonus.objection}"
              </p>
              <ul className="space-y-2">
                {bonus.items.map((item, j) => (
                  <li key={j} className="flex gap-2 text-sm">
                    <Check className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              {bonus.destinations && (
                <p className="mt-4 text-xs text-muted-foreground">
                  <strong>Destinos:</strong> {bonus.destinations}
                </p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
}

// SEÇÃO 10: Ancoragem e Preço
function PricingSection() {
  return (
    <Section id="preco">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="heading-lg mb-4">
            Quanto Vale Ter a Liberdade de Viajar Pra Onde Você Quiser?
          </h2>
        </div>
        
        {/* Comparativo */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Card className="border-2 border-red-200 bg-red-50/50">
            <CardContent className="p-6">
              <h4 className="font-bold text-lg mb-2 text-red-700">Opção 1: Consultor de Viagens</h4>
              <p className="text-2xl font-bold text-red-600 mb-2">R$ 1.500 - R$ 3.000</p>
              <p className="text-sm text-red-600">POR VIAGEM</p>
              <div className="mt-4 flex items-start gap-2 text-sm text-red-700">
                <X className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>O conhecimento não fica com você</span>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-2 border-red-200 bg-red-50/50">
            <CardContent className="p-6">
              <h4 className="font-bold text-lg mb-2 text-red-700">Opção 2: Cursos Separados</h4>
              <p className="text-2xl font-bold text-red-600 mb-2">R$ 1.388</p>
              <p className="text-sm text-red-600">TOTAL</p>
              <div className="mt-4 flex items-start gap-2 text-sm text-red-700">
                <X className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>Informações desencontradas</span>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-2 border-red-200 bg-red-50/50">
            <CardContent className="p-6">
              <h4 className="font-bold text-lg mb-2 text-red-700">Opção 3: Aprender Sozinho</h4>
              <p className="text-2xl font-bold text-red-600 mb-2">"Grátis"</p>
              <p className="text-sm text-red-600">MAS SEU TEMPO NÃO É</p>
              <div className="mt-4 flex items-start gap-2 text-sm text-red-700">
                <X className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>Meses pesquisando + erros caros</span>
              </div>
            </CardContent>
          </Card>
        </div>
        
        {/* Valor do método */}
        <Card className="card-elevated border-0 bg-white mb-12">
          <CardContent className="p-8">
            <h3 className="heading-md text-center mb-6">
              Com o Método Viagem Livre, você recebe:
            </h3>
            <div className="space-y-4 max-w-2xl mx-auto">
              <div className="flex justify-between items-center py-3 border-b">
                <span>Acesso Vitalício ao Programa Guiado (6 módulos)</span>
                <span className="font-bold">R$ 1.997</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b">
                <span>12 Meses de Acompanhamento (lives + alertas)</span>
                <span className="font-bold">R$ 497</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b">
                <span>Suporte Individual Direto (WhatsApp + E-mail)</span>
                <span className="font-bold">R$ 497</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b">
                <span>Bônus: Lista dos 5 Melhores Cartões</span>
                <span className="font-bold text-primary">Incluso</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b">
                <span>Bônus: Guia de 10 Destinos Inteligentes</span>
                <span className="font-bold text-primary">Incluso</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b">
                <span>Bônus: Kit com 104 itens de Checklist</span>
                <span className="font-bold text-primary">Incluso</span>
              </div>
              <div className="flex justify-between items-center py-4 bg-primary/5 rounded-lg px-4 mt-4">
                <span className="font-bold text-lg">VALOR TOTAL</span>
                <span className="font-bold text-lg">Mais de R$ 2.991</span>
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* Preço final */}
        <Card className="card-elevated border-4 border-accent bg-white overflow-hidden">
          <div className="bg-accent text-white text-center py-3">
            <span className="font-bold">OFERTA DE LANÇAMENTO</span>
          </div>
          <CardContent className="p-8 text-center">
            <p className="text-muted-foreground mb-2">De <span className="line-through">R$ 697</span></p>
            <p className="text-5xl md:text-6xl font-bold text-primary mb-2">
              12x de R$ 39,86
            </p>
            <p className="text-xl text-muted-foreground mb-6">
              ou <strong>R$ 397</strong> à vista
            </p>
            
            <CTAButton size="large" className="w-full max-w-md">
              QUERO MINHA LIBERDADE DE VIAJAR AGORA
            </CTAButton>
            
            <div className="flex flex-wrap justify-center gap-4 mt-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-primary" />
                <span>Pagamento 100% seguro</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary" />
                <span>Acesso imediato</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-primary" />
                <span>Garantia de 30 dias</span>
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* Justificativa do preço */}
        <div className="mt-8 text-center max-w-2xl mx-auto">
          <p className="text-body text-muted-foreground">
            <strong>Por que R$ 397?</strong> Porque eu quero que você ENTRE. 
            R$ 397 à vista é menos que UMA passagem aérea que você vai economizar. 
            E em troca, você recebe o mapa completo pra economizar em TODAS as suas viagens, pra sempre.
          </p>
        </div>
      </div>
    </Section>
  );
}

// SEÇÃO 11: Garantia
function GuaranteeSection() {
  return (
    <Section bg="white" id="garantia">
      <div className="max-w-3xl mx-auto text-center">
        <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <Shield className="w-12 h-12 text-primary" />
        </div>
        
        <h2 className="heading-lg mb-4">
          Seu Risco é ZERO. A Decisão é Minha.
        </h2>
        
        <div className="bg-primary/5 rounded-2xl p-8 mb-8">
          <p className="text-xl font-bold text-primary mb-4">
            GARANTIA INCONDICIONAL DE 30 DIAS
          </p>
          <p className="text-body mb-6">
            Você tem 30 dias completos pra assistir todas as aulas, testar as estratégias, 
            usar os bônus, participar das lives e tirar todas as suas dúvidas comigo.
          </p>
          <p className="text-body">
            Se por QUALQUER motivo você achar que não é pra você, basta me enviar 
            UM ÚNICO EMAIL dentro de 30 dias. Eu devolvo <strong>100% do seu dinheiro</strong>. 
            Sem perguntas. Sem burocracia. Sem enrolação.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-4 text-left">
          <div className="flex items-start gap-3 p-4 bg-background rounded-lg">
            <Check className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
            <span>Ou você ama o método e começa a planejar sua próxima viagem</span>
          </div>
          <div className="flex items-start gap-3 p-4 bg-background rounded-lg">
            <Check className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
            <span>Ou você fica com seu dinheiro de volta</span>
          </div>
        </div>
        
        <p className="mt-8 text-lg font-semibold text-primary">
          Você literalmente não tem nada a perder.
        </p>
      </div>
    </Section>
  );
}

// SEÇÃO 12: Provas de Economia
function ProofSection() {
  const proofs = [
    {
      route: "GIG → EZE (Econômica)",
      original: "R$ 1.689",
      final: "R$ 529",
      savings: "68%",
      miles: "30.000 milhas Azul"
    },
    {
      route: "EZE → GIG (Executiva)",
      original: "R$ 11.444",
      final: "R$ 1.829",
      savings: "84%",
      miles: "87.000 milhas Azul"
    },
    {
      route: "GRU → AMS (Econômica)",
      original: "R$ 5.699",
      final: "R$ 3.692",
      savings: "35%",
      miles: "216.900 milhas Smiles"
    }
  ];

  return (
    <Section>
      <div className="text-center mb-12">
        <h2 className="heading-lg mb-4">
          Passagens Reais Que Vão Te Economizar de 20% a 84%
        </h2>
        <p className="text-body text-muted-foreground max-w-2xl mx-auto">
          Exemplos de passagens que eu encontro e você vai aprender a encontrar também
        </p>
      </div>
      
      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {proofs.map((proof, i) => (
          <Card key={i} className="card-elevated border-0 overflow-hidden">
            <div className="bg-primary text-primary-foreground p-4 text-center">
              <Plane className="w-6 h-6 mx-auto mb-2" />
              <p className="font-bold">{proof.route}</p>
            </div>
            <CardContent className="p-6 text-center">
              <p className="text-sm text-muted-foreground mb-1">Preço normal</p>
              <p className="text-xl line-through text-red-500 mb-4">{proof.original}</p>
              
              <p className="text-sm text-muted-foreground mb-1">Com o método</p>
              <p className="text-3xl font-bold text-primary mb-2">{proof.final}</p>
              <p className="text-xs text-muted-foreground mb-4">{proof.miles}</p>
              
              <div className="bg-accent/10 text-accent font-bold py-2 px-4 rounded-full inline-block">
                {proof.savings} de economia
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      
      <p className="text-center mt-8 text-muted-foreground max-w-2xl mx-auto">
        "Nem toda emissão em milhas é 'aquela pechincha'. O método também serve para 
        reconhecer quando o desconto é só ok e decidir melhor."
      </p>
    </Section>
  );
}

// SEÇÃO 13: FAQ
function FAQSection() {
  const faqs = [
    {
      question: "As aulas são ao vivo ou gravadas?",
      answer: "O curso é 100% online com aulas gravadas (acesso vitalício). Você assiste no seu ritmo, quando e onde quiser. As lives mensais de suporte são ao vivo, mas ficam gravadas pra você assistir depois caso não consiga participar."
    },
    {
      question: "Por quanto tempo terei acesso?",
      answer: "O acesso às aulas e materiais é VITALÍCIO. Uma vez dentro, você está dentro pra sempre. O acesso às lives mensais, grupo de alertas e suporte direto é por 12 meses."
    },
    {
      question: "Preciso ter cartão de crédito?",
      answer: "Não. Embora cartões acelerem o acúmulo de pontos, eu te ensino estratégias que funcionam mesmo sem cartão. Você vai aprender a economizar de VÁRIAS formas: passagens baratas em dinheiro, hospedagem com desconto, roteiros otimizados, e muito mais."
    },
    {
      question: "Em quanto tempo vejo resultado?",
      answer: "O ritmo depende da sua aplicação. Alguns alunos conseguem acumular pontos pra uma viagem em poucos meses. Outros preferem ir mais devagar e planejar com calma. O importante é que você terá clareza do caminho."
    },
    {
      question: "Terei suporte pra tirar dúvidas?",
      answer: "SIM! Você terá suporte direto por WhatsApp, e-mail e nos comentários das aulas por 12 meses. Além disso, tem as lives mensais onde eu tiro dúvidas ao vivo. Você não fica sozinho."
    },
    {
      question: "Esse curso serve pra quem já viaja?",
      answer: "COM CERTEZA. Se você já viaja, vai aprender a otimizar ainda mais seus gastos e descobrir estratégias que talvez você nem saiba que existem. Muitos alunos que já viajavam economizaram ainda mais depois de aplicar o método."
    },
    {
      question: "Posso parcelar no cartão de crédito?",
      answer: "Sim! Você pode parcelar em até 12x no cartão (12x de R$ 39,86) ou pagar à vista por R$ 397. O pagamento é 100% seguro e processado por plataforma certificada."
    }
  ];

  return (
    <Section bg="white" id="faq">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="heading-lg mb-4">Perguntas Frequentes</h2>
        </div>
        
        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, i) => (
            <AccordionItem 
              key={i} 
              value={`item-${i}`}
              className="bg-background rounded-lg px-6 border-0"
            >
              <AccordionTrigger className="text-left font-semibold hover:no-underline py-6">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-6">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </Section>
  );
}

// SEÇÃO 14: CTA Final
function FinalCTASection() {
  return (
    <section className="section-padding relative overflow-hidden" id="cta-final">
      {/* Background image */}
      <div className="absolute inset-0">
        <img 
          src={IMAGES.airplane_clouds}
          alt="Vista do avião"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/85" />
      </div>
      
      <div className="container relative z-10 text-white">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
          O Mundo é Grande Demais Pra Você Ficar Adiando Seu Sonho
        </h2>
        
        <p className="text-xl opacity-90 mb-8">
          Você chegou até aqui. Isso significa que alguma coisa dentro de você 
          sabe que <strong>é possível</strong>.
        </p>
        
        <div className="grid md:grid-cols-2 gap-6 mb-10 text-left">
          <div className="bg-white/10 rounded-xl p-6">
            <p className="font-bold mb-2">Escolha 1:</p>
            <p className="opacity-90">
              Continuar no labirinto. Pagando caro, viajando pouco (ou nada), 
              adiando mais um ano.
            </p>
          </div>
          <div className="bg-white/20 rounded-xl p-6 border-2 border-white/30">
            <p className="font-bold mb-2">Escolha 2:</p>
            <p className="opacity-90">
              Pegar o mapa que eu estou te oferecendo. Aprender o caminho. 
              E finalmente realizar o que você sempre quis.
            </p>
          </div>
        </div>
        
        <p className="text-2xl font-bold mb-8">
          Você vai continuar sonhando... ou vai começar a viver?
        </p>
        
        <a 
          href={CHECKOUT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-white text-primary font-bold py-5 px-10 rounded-lg text-lg hover:bg-white/90 transition-all hover:scale-[1.02]"
        >
          EU QUERO VIAJAR MAIS GASTANDO MENOS
        </a>
        
        <div className="flex flex-wrap justify-center gap-6 mt-8 text-sm opacity-90">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4" />
            <span>Acesso imediato</span>
          </div>
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4" />
            <span>Garantia de 30 dias</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4" />
            <span>+800 famílias já confiaram</span>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}

// SEÇÃO 15: Footer
function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          {/* Disclaimer */}
          <p className="text-sm opacity-70 text-center mb-8">
            Os resultados de economia podem variar de pessoa para pessoa e dependem 
            da aplicação do método apresentado. Este site não possui afiliação com 
            o Facebook, Instagram ou qualquer entidade relacionada. Todas as estratégias 
            ensinadas são legais e éticas, baseadas em conhecimento público e experiência prática.
          </p>
          
          <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm opacity-70">
              © 2026 Método Viagem Livre. Todos os direitos reservados.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="opacity-70 hover:opacity-100 transition-opacity">
                Termos de Uso
              </a>
              <a href="#" className="opacity-70 hover:opacity-100 transition-opacity">
                Política de Privacidade
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

// Navbar fixo
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-primary shadow-lg' : 'bg-primary/95'
    }`}>
      <div className="container py-4">
        <div className="flex items-center justify-between">
          <a href="#" className="text-white font-bold text-xl">
            Método Viagem Livre
          </a>
          <div className="hidden md:flex items-center gap-6 text-white/80 text-sm">
            <a href="#depoimentos" className="hover:text-white transition-colors">Depoimentos</a>
            <a href="#modulos" className="hover:text-white transition-colors">Módulos</a>
            <a href="#bonus" className="hover:text-white transition-colors">Bônus</a>
            <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
          </div>
          <a 
            href={CHECKOUT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-accent text-white font-semibold py-2 px-4 rounded-lg text-sm hover:bg-accent/90 transition-colors"
          >
            Quero Entrar
          </a>
        </div>
      </div>
    </nav>
  );
}

// Página principal
export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-16">
        <HeroSection />
        <VSLSection />
        <TestimonialsSection />
        <PainPointsSection />
        <StorySection />
        <ProductSection />
        <DeliverablesSection />
        <ModulesSection />
        <BonusSection />
        <PricingSection />
        <GuaranteeSection />
        <ProofSection />
        <FAQSection />
        <FinalCTASection />
      </main>
      <Footer />
    </div>
  );
}
