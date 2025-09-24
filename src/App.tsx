import React from 'react';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-slate-900 to-blue-950 text-white flex items-center justify-center px-6">
      <div className="max-w-2xl text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-blue-500 to-amber-400">
          Welcome to Chalkmore
        </h1>
        <p className="mt-4 text-lg text-white/80">
          A modern school management platform. Explore features in the landing page while we build out the app.
        </p>
        <div className="mt-8 inline-flex items-center gap-3">
          <a
            href="#"
            className="rounded-xl px-6 py-3 font-semibold border border-white/20 bg-white/10 backdrop-blur hover:-translate-y-0.5 hover:scale-[1.02] transition shadow-[0_10px_30px_rgba(59,130,246,0.25)]"
          >
            Get Early Access
          </a>
          <a
            href="#features"
            className="rounded-xl px-6 py-3 font-semibold text-blue-300 hover:text-amber-300 transition"
          >
            Learn more
          </a>
        </div>
        <div className="mt-6 flex items-center justify-center gap-3 flex-wrap">
          <a
            className="rounded-full px-4 py-2 border border-white/20 bg-white/5 hover:bg-white/10 transition"
            href="https://wa.me/916374749765?text=Hello%20Chalkmore%20team%2C%20I%20am%20interested%20in%20the%20platform."
            target="_blank"
            rel="noopener"
          >
            💬 WhatsApp us
          </a>
          <a
            className="rounded-full px-4 py-2 border border-white/20 bg-white/5 hover:bg-white/10 transition"
            href="mailto:evoulth.work@gmail.com"
          >
            ✉️ evoulth.work@gmail.com
          </a>
        </div>
      </div>
    </div>
  );
}

export default App;
