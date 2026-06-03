import Link from "next/link";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-screen pt-20 flex items-center justify-center">
      <div className="text-center space-y-6 px-6">
        <p className="font-serif text-8xl font-light text-sand-200">404</p>
        <h1 className="font-serif text-3xl font-light text-charcoal">Page introuvable</h1>
        <p className="font-sans text-sm text-sand-500 max-w-sm mx-auto">
          Cette page n'existe pas ou a été déplacée. Retournez à l'accueil ou parcourez notre catalogue.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <Link href="/">
            <Button variant="primary">Retour à l'accueil</Button>
          </Link>
          <Link href="/catalog">
            <Button variant="outline">Voir le catalogue</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
