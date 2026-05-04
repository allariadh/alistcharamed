import { Calendar, Video, Clock } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";

const formSchema = z.object({
  fullName: z.string().min(2, "Le nom est requis"),
  dob: z.string().min(1, "Date de naissance requise"),
  phone: z.string().min(10, "Numéro de téléphone invalide"),
  email: z.string().email("Email invalide"),
  symptoms: z.string().min(10, "Veuillez détailler vos symptômes"),
});

export default function Booking() {
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      dob: "",
      phone: "",
      email: "",
      symptoms: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    toast({
      title: "Rendez-vous confirmé !",
      description: "Vous recevrez un email de confirmation avec le lien de connexion.",
    });
    setTimeout(() => setLocation("/"), 2000);
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1 py-10 md:py-16">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="mb-10">
            <h1 className="text-3xl md:text-4xl font-extrabold text-foreground mb-2">
              Prise de Rendez-vous
            </h1>
            <p className="text-muted-foreground">
              Veuillez confirmer les détails de votre consultation.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Left Column - Summary */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
                <h2 className="text-xl font-bold text-foreground mb-6">Résumé de la consultation</h2>
                
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-16 h-16 rounded-full overflow-hidden border border-border shrink-0">
                    <img src="/doctor-portrait.png" alt="Dr. Thomas Dubois" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground text-lg">Dr. Thomas Dubois</h3>
                    <p className="text-muted-foreground">Pédiatre</p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <div className="text-sm font-bold text-muted-foreground mb-2">DATE & HEURE</div>
                    <div className="flex items-center gap-2 text-foreground font-medium">
                      <Calendar className="w-5 h-5 text-primary" />
                      <span>Jeudi 15 Mai à 14h30</span>
                    </div>
                  </div>

                  <div>
                    <div className="text-sm font-bold text-muted-foreground mb-2">TYPE DE CONSULTATION</div>
                    <div className="flex items-center gap-2 text-foreground font-medium">
                      <Video className="w-5 h-5 text-primary" />
                      <span>Téléconsultation vidéo</span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 bg-blue-50 dark:bg-blue-950/20 p-4 rounded-lg border border-blue-100 dark:border-blue-900/50 flex gap-3">
                  <Clock className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                  <p className="text-sm text-blue-800 dark:text-blue-300">
                    Veuillez vous connecter 5 minutes avant le début de la consultation.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column - Form */}
            <div className="lg:col-span-7">
              <div className="bg-card border border-border rounded-xl p-6 md:p-8 shadow-sm">
                <h2 className="text-xl font-bold text-foreground mb-6">Informations du patient</h2>
                
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="fullName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Nom complet</FormLabel>
                            <FormControl>
                              <Input placeholder="Jean Dupont" {...field} data-testid="input-booking-name" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="dob"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Date de naissance</FormLabel>
                            <FormControl>
                              <Input type="date" {...field} data-testid="input-booking-dob" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Numéro de téléphone</FormLabel>
                            <FormControl>
                              <Input type="tel" placeholder="06 12 34 56 78" {...field} data-testid="input-booking-phone" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Adresse email</FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="jean.dupont@email.com" {...field} data-testid="input-booking-email" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="symptoms"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Motif / symptômes</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Décrivez brièvement la raison de votre consultation..." 
                              className="min-h-[100px] resize-none" 
                              {...field} 
                              data-testid="input-booking-symptoms"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="pt-4">
                      <Button type="submit" size="lg" className="w-full h-14 text-lg font-bold" data-testid="button-booking-submit">
                        ✓ Confirmer le rendez-vous
                      </Button>
                      <p className="text-center text-xs text-muted-foreground mt-4">
                        En confirmant, vous acceptez les conditions d'utilisation de la plateforme.
                      </p>
                    </div>
                  </form>
                </Form>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
