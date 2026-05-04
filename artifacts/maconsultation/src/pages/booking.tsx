import { Calendar, Video, Clock, CheckCircle } from "lucide-react";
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
import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";

const formSchema = z.object({
  fullName: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
  dob: z.string().min(1, "Date de naissance requise"),
  phone: z.string().min(8, "Numéro de téléphone invalide"),
  email: z.string().email("Adresse email invalide"),
  symptoms: z.string().min(10, "Veuillez détailler vos symptômes (min. 10 caractères)"),
});

type FormValues = z.infer<typeof formSchema>;

export default function Booking() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      dob: "",
      phone: "",
      email: "",
      symptoms: "",
    },
  });

  async function onSubmit(values: FormValues) {
    setIsSubmitting(true);
    try {
      // HTML date input already returns YYYY-MM-DD — correct format for Supabase DATE columns
      const payload = {
        full_name: values.fullName,
        date_of_birth: values.dob || null,
        phone: values.phone,
        email: values.email,
        symptoms: values.symptoms,
        doctor_name: "Dr. Thomas Dubois",
        specialty: "Pédiatre",
        appointment_date: "2025-05-15",
        appointment_time: "14:30",
        consultation_type: "Téléconsultation vidéo",
        status: "pending",
      };

      console.log("Inserting into appointments:", payload);

      const { data, error } = await supabase
        .from("appointments")
        .insert([payload])
        .select();

      if (error) {
        // Log the full Supabase error object for debugging
        console.error("Supabase error:", {
          message: error.message,
          details: error.details,
          hint: error.hint,
          code: error.code,
        });

        // Build a readable message from Supabase's error fields
        const parts: string[] = [];
        if (error.message) parts.push(error.message);
        if (error.details) parts.push(`Détails : ${error.details}`);
        if (error.hint) parts.push(`Conseil : ${error.hint}`);
        if (error.code) parts.push(`Code : ${error.code}`);

        toast({
          title: "Erreur Supabase",
          description: parts.join(" — ") || "Erreur inconnue.",
          variant: "destructive",
        });
        return;
      }

      console.log("Insert successful:", data);
      setIsConfirmed(true);
      toast({
        title: "Rendez-vous confirmé !",
        description: "Votre rendez-vous a bien été enregistré dans la base de données.",
      });
      form.reset();
    } catch (err: unknown) {
      // Catch unexpected JS errors (network failure, etc.)
      const message =
        err instanceof Error
          ? err.message
          : typeof err === "object" && err !== null && "message" in err
          ? String((err as Record<string, unknown>).message)
          : "Erreur réseau ou inattendue.";
      console.error("Unexpected error:", err);
      toast({
        title: "Erreur inattendue",
        description: message,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1 py-10 md:py-16">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="mb-10">
            <h1 className="text-3xl md:text-4xl font-extrabold text-foreground mb-2" data-testid="text-booking-title">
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
                    <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2">Date &amp; Heure</div>
                    <div className="flex items-center gap-2 text-foreground font-medium">
                      <Calendar className="w-5 h-5 text-primary" />
                      <span>Jeudi 15 Mai à 14h30</span>
                    </div>
                  </div>

                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2">Type de consultation</div>
                    <div className="flex items-center gap-2 text-foreground font-medium">
                      <Video className="w-5 h-5 text-primary" />
                      <span>Téléconsultation vidéo</span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 bg-blue-50 p-4 rounded-lg border border-blue-100 flex gap-3">
                  <Clock className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                  <p className="text-sm text-blue-800">
                    Veuillez vous connecter 5 minutes avant le début de la consultation.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column - Form */}
            <div className="lg:col-span-7">
              <div className="bg-card border border-border rounded-xl p-6 md:p-8 shadow-sm">

                {isConfirmed ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center gap-4" data-testid="status-booking-confirmed">
                    <div className="bg-green-100 rounded-full p-4">
                      <CheckCircle className="w-12 h-12 text-green-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-foreground">Rendez-vous confirmé !</h2>
                    <p className="text-muted-foreground max-w-sm">
                      Votre rendez-vous avec Dr. Thomas Dubois a bien été enregistré. Un email de confirmation vous sera envoyé.
                    </p>
                    <Button
                      variant="outline"
                      className="mt-4"
                      onClick={() => setIsConfirmed(false)}
                      data-testid="button-booking-new"
                    >
                      Prendre un autre rendez-vous
                    </Button>
                  </div>
                ) : (
                  <>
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
                                  <Input placeholder="Ex: Jean Dupont" {...field} data-testid="input-booking-name" />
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
                                  <Input type="tel" placeholder="+33 6 12 34 56 78" {...field} data-testid="input-booking-phone" />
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
                                  <Input type="email" placeholder="jean.dupont@exemple.com" {...field} data-testid="input-booking-email" />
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
                              <FormLabel>Motif de la consultation ou symptômes</FormLabel>
                              <FormControl>
                                <Textarea
                                  placeholder="Décrivez brièvement les raisons de votre consultation..."
                                  className="min-h-[120px] resize-none"
                                  {...field}
                                  data-testid="input-booking-symptoms"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <div className="pt-2">
                          <Button
                            type="submit"
                            size="lg"
                            className="w-full h-14 text-base font-bold"
                            disabled={isSubmitting}
                            data-testid="button-booking-submit"
                          >
                            {isSubmitting ? (
                              <span className="flex items-center gap-2">
                                <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                                Envoi en cours...
                              </span>
                            ) : (
                              <span className="flex items-center gap-2">
                                <CheckCircle className="w-5 h-5" />
                                Confirmer le rendez-vous
                              </span>
                            )}
                          </Button>
                          <p className="text-center text-xs text-muted-foreground mt-4">
                            En confirmant, vous acceptez les conditions d'utilisation de la plateforme.
                          </p>
                        </div>
                      </form>
                    </Form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
