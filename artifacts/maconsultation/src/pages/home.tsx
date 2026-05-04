import { Search, MapPin, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1">
        <section className="container mx-auto px-4 pt-20 pb-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column */}
            <div className="space-y-8">
              <h1 className="text-4xl md:text-5xl font-extrabold text-foreground leading-tight">
                Consultez les meilleurs médecins certifiés depuis chez vous
              </h1>
              <p className="text-lg text-muted-foreground">
                Trouvez rapidement un spécialiste qualifié et prenez rendez-vous pour une téléconsultation ou une visite en cabinet.
              </p>

              {/* Search Bar */}
              <div className="bg-card p-2 rounded-xl shadow-lg border border-border flex flex-col md:flex-row gap-2">
                <div className="flex-1 flex items-center gap-2 px-3 bg-muted/50 rounded-lg">
                  <Search className="w-5 h-5 text-muted-foreground" />
                  <Input 
                    type="text" 
                    placeholder="Spécialité, symptôme..." 
                    className="border-0 bg-transparent focus-visible:ring-0 px-1"
                    data-testid="input-search-specialty"
                  />
                </div>
                <div className="flex-1 flex items-center gap-2 px-3 bg-muted/50 rounded-lg">
                  <MapPin className="w-5 h-5 text-muted-foreground" />
                  <Input 
                    type="text" 
                    placeholder="Ville ou Téléconsultation" 
                    className="border-0 bg-transparent focus-visible:ring-0 px-1"
                    data-testid="input-search-location"
                  />
                </div>
                <Button size="lg" className="w-full md:w-auto h-12 px-8" data-testid="button-search">
                  Rechercher
                </Button>
              </div>

              {/* Trust indicators */}
              <div className="flex items-center gap-4 pt-4">
                <div className="flex -space-x-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-background bg-muted flex items-center justify-center overflow-hidden">
                       <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i}`} alt="Patient" className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
                <div className="text-sm font-medium text-foreground">
                  <span className="text-primary font-bold">+10k</span> patients satisfaits
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3] bg-muted">
                <img 
                  src="/home-hero.png" 
                  alt="Doctor" 
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 bg-card p-4 rounded-xl shadow-xl border border-border flex items-center gap-4 animate-in slide-in-from-bottom-4">
                <div className="bg-primary/10 p-3 rounded-full text-primary">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-bold text-foreground">Médecins Certifiés</div>
                  <div className="text-sm text-muted-foreground">Vérifiés par l'Ordre</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
