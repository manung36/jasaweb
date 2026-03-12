import { Hero, Services, Portfolio, Testimonials, WhatsAppCTA } from "./components";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FFF7ED]">
      <Hero />
      <Services />
      <Portfolio />
      <Testimonials />
      <WhatsAppCTA />
      
      {/* Footer */}
      <footer className="py-8 px-4 sm:px-6 lg:px-8 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold text-orange-500">JasaWeb</h3>
            <p className="text-gray-400 text-sm mt-1">
              Solusi digital terbaik untuk bisnis Anda
            </p>
          </div>
          <div className="text-gray-400 text-sm">
            © 2024 JasaWeb. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}
