import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/about')({
  component: About,
})

function About() {
  return (
    <main className="page-wrap px-4 py-12">
      <section className="bg-card border rounded-2xl p-6 sm:p-8 shadow-sm">
        <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">Tentang Kami</p>
        <h1 className="text-4xl font-bold text-foreground mb-4 sm:text-5xl tracking-tight">
          A small starter with room to grow.
        </h1>
        <p className="m-0 max-w-3xl text-base leading-relaxed text-muted-foreground">
          TanStack Start gives you type-safe routing, server functions, and
          modern SSR defaults. Use this as a clean foundation, then layer in
          your own routes, styling, and add-ons.
        </p>
      </section>
    </main>
  )
}
