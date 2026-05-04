import { Calendar, Shield, Video, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function EspaceMedecin() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-16 md:py-24 bg-card border-b border-border">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <h1 className="text-4xl md:text-5xl font-extrabold text-foreground leading-tight">
                  Rejoignez la clinique numérique de demain
                </h1>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Développez votre patientèle, optimisez votre temps et offrez un suivi de qualité grâce à notre plateforme de téléconsultation sécurisée conçue par et pour des médecins.
                </p>
                <Button size="lg" className="h-12 px-8 text-base" data-testid="button-create-profile">
                  Créer mon profil praticien <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </div>
              <div className="relative">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                  <img 
                    src="/medecin-hero.png" 
                    alt="Doctor at laptop" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl font-extrabold text-foreground mb-4">
                Pourquoi choisir MaConsultation ?
              </h2>
              <p className="text-lg text-muted-foreground">
                Des outils pensés pour simplifier votre quotidien médical.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-card border border-border rounded-xl p-8 hover:shadow-md transition-shadow">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                  <Calendar className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-4">Gestion des rendez-vous</h3>
                <p className="text-muted-foreground">
                  Un agenda intelligent synchronisé avec vos disponibilités pour réduire les rendez-vous non honorés.
                </p>
              </div>

              <div className="bg-card border border-border rounded-xl p-8 hover:shadow-md transition-shadow">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                  <Shield className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-4">Paiements sécurisés</h3>
                <p className="text-muted-foreground">
                  Facturation automatisée et garantie de paiement pour chaque consultation réalisée sur la plateforme.
                </p>
              </div>

              <div className="bg-card border border-border rounded-xl p-8 hover:shadow-md transition-shadow">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                  <Video className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-4">Téléconsultation HD</h3>
                <p className="text-muted-foreground">
                  Une interface vidéo fluide et sécurisée (HDS) avec partage de documents intégré au dossier patient.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
