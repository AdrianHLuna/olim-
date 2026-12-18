import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <h1 className="font-heading text-4xl font-semibold italic text-primary">404</h1>
      <p className="mt-4 text-muted-foreground">
        No encontramos la página que buscas. Puede que el enlace esté roto o la página se haya movido.
      </p>
      <div className="mt-8 flex gap-4">
        <Link href="/" className="rounded-[8px_24px_8px_24px] bg-primary px-6 py-3 font-semibold text-primary-foreground">
          Ir al inicio
        </Link>
        <Link href="/servicios" className="rounded-[8px_24px_8px_24px] border border-border px-6 py-3 font-semibold text-ink">
          Ver tratamientos
        </Link>
      </div>
    </main>
  );
}
