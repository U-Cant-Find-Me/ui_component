export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(50%_50%_at_50%_0%,rgba(120,119,198,0.25)_0%,rgba(120,119,198,0)_60%)]" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24 text-center">
          <p className="mx-auto inline-flex items-center gap-2 rounded-full border border-black/10 dark:border-white/10 bg-white/60 dark:bg-neutral-900/60 px-3 py-1 text-xs text-foreground/70 backdrop-blur">Reusable UI components</p>
          <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight">
            <span className="bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 bg-clip-text text-transparent">Build beautiful UIs</span>
            <span className="block">with modern components</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg text-foreground/70">
            Copy, paste, and customize. Accessible, unstyled primitives with sensible defaults.
          </p>
          <div className="mt-6 flex items-center justify-center gap-3">
            <a href="#get-started" className="inline-flex items-center justify-center rounded-md bg-foreground text-background px-4 py-2 text-sm font-medium hover:opacity-90">
              Get Started
            </a>
            <a href="#components" className="inline-flex items-center justify-center rounded-md border border-black/10 dark:border-white/10 px-4 py-2 text-sm font-medium hover:bg-black/5 dark:hover:bg-white/10">
              Browse Components
            </a>
          </div>

          {/* Code preview */}
          <div className="mx-auto mt-10 max-w-5xl rounded-xl border border-black/10 dark:border-white/10 bg-white/60 dark:bg-neutral-900/60 p-4 text-left backdrop-blur">
            <div className="mb-3 flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </div>
            <pre className="overflow-x-auto text-sm leading-6"><code>{`import { Button } from "@/components/ui/button";

export default function Example() {
  return (
    <div className="flex items-center gap-3">
      <Button>Default</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="ghost">Ghost</Button>
    </div>
  );
}`}</code></pre>
          </div>
        </div>
      </section>

      {/* Get Started */}
      <section id="get-started" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Get Started</h2>
        <p className="mt-2 text-foreground/70">Install dependencies and start building.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-lg border border-black/10 dark:border-white/10 p-5">
            <h3 className="font-semibold">Install</h3>
            <pre className="mt-3 rounded bg-black/5 dark:bg-white/10 p-3 text-sm"><code>npm install react react-dom next</code></pre>
          </div>
          <div className="rounded-lg border border-black/10 dark:border-white/10 p-5">
            <h3 className="font-semibold">Start dev server</h3>
            <pre className="mt-3 rounded bg-black/5 dark:bg-white/10 p-3 text-sm"><code>npm run dev</code></pre>
          </div>
        </div>
      </section>

      {/* components.json anchor */}
      <section id="componentsjson" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        <h3 className="text-lg font-semibold">components.json</h3>
        <p className="mt-1 text-foreground/70">Configure your component registry and preferences.</p>
      </section>

      {/* Installation */}
      <section id="installation" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Installation</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-black/10 dark:border-white/10 p-5">
            <h3 className="font-semibold">Next.js</h3>
            <pre className="mt-3 rounded bg-black/5 dark:bg-white/10 p-3 text-sm"><code>npx create-next-app@latest</code></pre>
          </div>
          <div className="rounded-lg border border-black/10 dark:border-white/10 p-5">
            <h3 className="font-semibold">Vite</h3>
            <pre className="mt-3 rounded bg-black/5 dark:bg-white/10 p-3 text-sm"><code>npm create vite@latest</code></pre>
          </div>
        </div>
      </section>

      {/* Theming + Dark Mode */}
      <section id="theming" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Theming</h2>
        <p className="mt-2 text-foreground/70">Use CSS variables and utility classes to style components your way.</p>
      </section>
      <section id="dark-mode" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Dark Mode</h2>
        <p className="mt-2 text-foreground/70">First-class dark mode support using the <code>dark</code> variant.</p>
      </section>

      {/* Components grid */}
      <section id="components" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Components</h2>
        <p className="mt-2 text-foreground/70">Explore commonly used building blocks.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            "Accordion",
            "Alert",
            "Avatar",
            "Badge",
            "Button",
            "Card",
            "Dialog",
            "Dropdown Menu",
            "Input",
            "Select",
            "Switch",
            "Tabs",
          ].map((name) => (
            <a
              key={name}
              href={`#${name.toLowerCase().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-")}`}
              className="group rounded-lg border border-black/10 dark:border-white/10 p-4 transition-colors hover:bg-black/5 dark:hover:bg-white/10"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">{name}</h3>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 opacity-60 group-hover:opacity-100">
                  <path d="M5 12h12.586l-4.293 4.293 1.414 1.414L21.414 12l-6.707-6.707-1.414 1.414L17.586 11H5v1z" />
                </svg>
              </div>
              <p className="mt-1 text-sm text-foreground/70">Open the {name} docs</p>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
