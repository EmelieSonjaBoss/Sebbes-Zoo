export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <h1 className="text-5xl md:text-7xl font-extrabold text-zoo-accent drop-shadow-sm">Sebbes Zoo</h1>
      <p className="mt-4 text-xl md:text-2xl text-zoo-accent/90 max-w-2xl">
        Välkommen till zoo:t.
      </p>
      <div className="mt-8 flex items-center gap-4">
        <span className="inline-block h-3 w-3 rounded-full bg-zoo-turquoise animate-bounce" />
        <span className="inline-block h-3 w-3 rounded-full bg-zoo-turquoise/70 animate-bounce [animation-delay:120ms]" />
        <span className="inline-block h-3 w-3 rounded-full bg-zoo-turquoise/50 animate-bounce [animation-delay:240ms]" />
      </div>
    </div>
  );
} 