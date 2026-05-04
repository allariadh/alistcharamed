import { Link, useLocation } from "wouter";
import { BriefcaseMedical } from "lucide-react";
import { Button } from "./ui/button";

export function Navbar() {
  const [location] = useLocation();

  const navLinks = [
    { href: "/", label: "Accueil" },
    { href: "/specialites", label: "Spécialités" },
    { href: "/espace-medecin", label: "Espace Médecin" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <nav className="bg-white border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2" data-testid="link-home">
          <BriefcaseMedical className="h-6 w-6 text-primary" />
          <span className="font-bold text-xl text-primary">MaConsultation</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                location === link.href
                  ? "text-primary border-b-2 border-primary py-5"
                  : "text-muted-foreground py-5 border-b-2 border-transparent"
              }`}
              data-testid={`nav-link-${link.label.toLowerCase()}`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <Link href="/booking" data-testid="link-booking-navbar">
            <div className="flex items-center border border-primary rounded-md overflow-hidden">
              <Button variant="ghost" className="rounded-none border-r border-primary/20 hover:bg-primary/5 h-9">
                Se connecter
              </Button>
              <Button className="rounded-none h-9 px-4">
                Prendre RDV
              </Button>
            </div>
          </Link>
        </div>
      </div>
    </nav>
  );
}
