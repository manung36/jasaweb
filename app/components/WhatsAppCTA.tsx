"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function WhatsAppCTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent("Halo, saya tertarik dengan jasa development aplikasi web Anda.");
    window.open(`https://wa.me/6281234567890?text=${message}`, "_blank");
  };

  return (
    <>
      {/* Final CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-orange-500 to-orange-600 p-8 sm:p-12 lg:p-16 text-center"
          >
            {/* Background Decorations */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
              <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
            </div>

            {/* Content */}
            <div className="relative z-10">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4"
              >
                Siap Memulai Proyek Anda?
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-lg sm:text-xl text-orange-100 mb-8 max-w-2xl mx-auto"
              >
                Hubungi kami sekarang untuk konsultasi gratis dan dapatkan penawaran terbaik untuk kebutuhan aplikasi web Anda.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleWhatsAppClick}
                  className="bg-white text-orange-500 font-bold py-4 px-8 rounded-full shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 5.834c-.604.074-1.238-.034-1.787-.201l-.364-.106-3.188.834c-.156.042-.333.002-.437-.103-.103-.105-.14-.262-.096-.403l.834-3.188-.106-.364c-.167-.549-.275-1.183-.201-1.787.165-1.308.793-2.486 1.76-3.318l.258-.225c.186-.163.47-.145.634.04.163.185.145.47-.04.634l-.258.225c-.761.665-1.267 1.593-1.396 2.617-.054.418.025.845.12 1.197l.074.242-1.003 3.838 3.838-1.003.242.074c.352.095.779.174 1.197.12 1.024-.129 1.952-.635 2.617-1.396l.225-.258c.163-.186.449-.203.634-.04.185.164.203.449.04.634l-.225.258c-.832.967-2.01 1.595-3.318 1.76z"/>
                    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.557 4.132 1.534 5.873L.052 22.385c-.146.44.247.833.687.687l4.512-1.482C7.132 23.443 9.045 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.417 0-4.63-.743-6.463-2.008-.173-.12-.371-.174-.57-.15l-3.013.99.99-3.013c.024-.199-.03-.397-.15-.57C1.743 16.63 1 14.417 1 12c0-6.075 4.925-11 11-11s11 4.925 11 11-4.925 11-11 11z"/>
                  </svg>
                  Chat WhatsApp Sekarang
                </motion.button>
              </motion.div>

              {/* Contact Info */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4 text-orange-100 text-sm"
              >
                <span className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  hello@jasaweb.id
                </span>
                <span className="hidden sm:inline">|</span>
                <span className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  +62 812-3456-7890
                </span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Floating WhatsApp Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ 
          opacity: isVisible ? 1 : 0, 
          scale: isVisible ? 1 : 0,
        }}
        transition={{ duration: 0.3 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={handleWhatsAppClick}
        className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all"
      >
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 5.834c-.604.074-1.238-.034-1.787-.201l-.364-.106-3.188.834c-.156.042-.333.002-.437-.103-.103-.105-.14-.262-.096-.403l.834-3.188-.106-.364c-.167-.549-.275-1.183-.201-1.787.165-1.308.793-2.486 1.76-3.318l.258-.225c.186-.163.47-.145.634.04.163.185.145.47-.04.634l-.258.225c-.761.665-1.267 1.593-1.396 2.617-.054.418.025.845.12 1.197l.074.242-1.003 3.838 3.838-1.003.242.074c.352.095.779.174 1.197.12 1.024-.129 1.952-.635 2.617-1.396l.225-.258c.163-.186.449-.203.634-.04.185.164.203.449.04.634l-.225.258c-.832.967-2.01 1.595-3.318 1.76z"/>
            <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.557 4.132 1.534 5.873L.052 22.385c-.146.44.247.833.687.687l4.512-1.482C7.132 23.443 9.045 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.417 0-4.63-.743-6.463-2.008-.173-.12-.371-.174-.57-.15l-3.013.99.99-3.013c.024-.199-.03-.397-.15-.57C1.743 16.63 1 14.417 1 12c0-6.075 4.925-11 11-11s11 4.925 11 11-4.925 11-11 11z"/>
          </svg>
        </motion.div>
        
        {/* Pulse Effect */}
        <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-20" />
      </motion.button>
    </>
  );
}
