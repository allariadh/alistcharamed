import { Link } from "wouter";
import { BriefcaseMedical } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-white border-t border-border py-12 mt-12">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <BriefcaseMedical className="h-5 w-5 text-primary" />
          <span className="font-bold text-lg text-primary">MaConsultation</span>
        </div>
        
        <div className="flex items-center gap-6 text-sm text-muted-foreground">
          <Link href="#" className="hover:text-primary transition-colors">Mentions légales</Link>
          <Link href="#" className="hover:text-primary transition-colors">Confidentialité</Link>
          <Link href="/contact" className="hover:text-primary transition-colors">Aide</Link>
          <Link href="#" className="hover:text-primary transition-colors">Partenaires</Link>
        </div>

        <div className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} MaConsultation. Tous droits réservés.
        </div>
      </div>
    </footer>
  );
}