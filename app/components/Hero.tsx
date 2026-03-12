"use client";

import { motion } from "framer-motion";

export default function Hero() {
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent("Halo, saya tertarik dengan jasa development aplikasi web Anda.");
    window.open(`https://wa.me/6281234567890?text=${message}`, "_blank");
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8">
      {/* Background Blob Shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            rotate: [0, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute -top-20 -left-20 w-96 h-96 bg-orange-200/50 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            rotate: [360, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute -bottom-20 -right-20 w-80 h-80 bg-orange-300/40 rounded-full blur-3xl"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span className="inline-block px-4 py-2 mb-6 text-sm font-medium text-orange-700 bg-orange-100 rounded-full">
            Solusi Digital Terpercaya
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight mb-6"
        >
          Jasa Pembuatan
          <span className="block text-orange-500">Aplikasi Web</span>
          Profesional
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto mb-10"
        >
          Kembangkan bisnis Anda dengan solusi digital yang modern, responsif, dan terpercaya. 
          Dari sistem peminjaman ruangan hingga company profile yang memukau.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleWhatsAppClick}
            className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-full shadow-lg shadow-orange-500/30 transition-all flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 5.834c-.604.074-1.238-.034-1.787-.201l-.364-.106-3.188.834c-.156.042-.333.002-.437-.103-.103-.105-.14-.262-.096-.403l.834-3.188-.106-.364c-.167-.549-.275-1.183-.201-1.787.165-1.308.793-2.486 1.76-3.318l.258-.225c.186-.163.47-.145.634.04.163.185.145.47-.04.634l-.258.225c-.761.665-1.267 1.593-1.396 2.617-.054.418.025.845.12 1.197l.074.242-1.003 3.838 3.838-1.003.242.074c.352.095.779.174 1.197.12 1.024-.129 1.952-.635 2.617-1.396l.225-.258c.163-.186.449-.203.634-.04.185.164.203.449.04.634l-.225.258c-.832.967-2.01 1.595-3.318 1.76z"/>
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.557 4.132 1.534 5.873L.052 22.385c-.146.44.247.833.687.687l4.512-1.482C7.132 23.443 9.045 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.417 0-4.63-.743-6.463-2.008-.173-.12-.371-.174-.57-.15l-3.013.99.99-3.013c.024-.199-.03-.397-.15-.57C1.743 16.63 1 14.417 1 12c0-6.075 4.925-11 11-11s11 4.925 11 11-4.925 11-11 11z"/>
            </svg>
            Konsultasi Gratis
          </motion.button>

          <motion.a
            href="#services"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white hover:bg-gray-50 text-gray-900 font-bold py-4 px-8 rounded-full shadow-lg border border-gray-200 transition-all"
          >
            Lihat Layanan
          </motion.a>
        </motion.div>
      </div>

      {/* Floating Illustration */}
      <motion.div
        animate={{
          y: [0, -20, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-10 right-10 w-32 h-32 bg-gradient-to-br from-orange-400 to-orange-600 rounded-3xl opacity-20 hidden lg:block"
      />
      <motion.div
        animate={{
          y: [0, 20, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-20 left-10 w-24 h-24 bg-gradient-to-br from-orange-300 to-orange-500 rounded-full opacity-20 hidden lg:block"
      />
    </section>
  );
}
