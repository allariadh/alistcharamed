import { Stethoscope, Smile, HeartPulse, Hand, Brain, PersonStanding, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const specialties = [
  {
    id: "medecine-generale",
    name: "Médecine Générale",
    description: "Consultations de premier recours, diagnostics et suivis réguliers.",
    icon: Stethoscope,
  },
  {
    id: "pediatrie",
    name: "Pédiatrie",
    description: "Suivi médical, vaccinations et soins dédiés aux enfants et nourrissons.",
    icon: Smile,
  },
  {
    id: "cardiologie",
    name: "Cardiologie",
    description: "Prévention, diagnostic et traitement des maladies du cœur et des vaisseaux.",
    icon: HeartPulse,
  },
  {
    id: "dermatologie",
    name: "Dermatologie",
    description: "Soins de la peau, des cheveux et des ongles. Dépistage et traitements.",
    icon: Hand,
  },
  {
    id: "psychologie",
    name: "Psychologie",
    description: "Accompagnement psychologique, thérapies et soutien émotionnel.",
    icon: Brain,
  },
  {
    id: "gynecologie",
    name: "Gynécologie",
    description: "Suivi gynécologique, grossesses et santé de la femme.",
    icon: PersonStanding,
  }
];

export default function Specialites() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h1 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">
              Nos Spécialités Médicales
            </h1>
            <p className="text-lg text-muted-foreground">
              Trouvez le bon expert pour vos besoins parmi notre réseau de praticiens qualifiés.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {specialties.map((specialty) => {
              const Icon = specialty.icon;
              return (
                <div 
                  key={specialty.id}
                  className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all duration-300 group"
                  data-testid={`card-specialty-${specialty.id}`}
                >
                  <div className="bg-primary/10 w-14 h-14 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">{specialty.name}</h3>
                  <p className="text-muted-foreground mb-6 line-clamp-2">
                    {specialty.description}
                  </p>
                  <Link 
                    href="/booking" 
                    className="inline-flex items-center text-primary font-medium hover:underline"
                    data-testid={`link-book-${specialty.id}`}
                  >
                    Voir les médecins <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
