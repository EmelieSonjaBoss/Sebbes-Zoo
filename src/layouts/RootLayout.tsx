import { Link, Outlet } from "react-router-dom";

export default function RootLayout() {
  return (
    <div className="min-h-screen bg-zoo-yellow font-zoo text-zoo-accent">
      <header className="sticky top-0 z-20 bg-white/70 backdrop-blur border-b border-zoo-turquoise">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="text-2xl font-extrabold text-zoo-accent">Sebbes Zoo</Link>
          <nav className="flex items-center gap-2">
            <Link to="/" className="px-3 py-2 rounded-lg hover:bg-zoo-turquoise/30 transition">Start</Link>
            <Link to="/animals" className="px-3 py-2 rounded-lg hover:bg-zoo-turquoise/30 transition">Djuren</Link>
          </nav>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="rounded-2xl bg-white/60 backdrop-blur shadow-md p-6">
          <Outlet />
        </div>
      </main>
      <footer className="py-8 text-center text-sm opacity-70">© {new Date().getFullYear()} Sebbes Zoo</footer>
    </div>
  );
} 