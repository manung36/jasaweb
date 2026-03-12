"use client";

import { motion } from "framer-motion";

const services = [
  {
    id: 1,
    title: "Peminjaman Ruangan",
    description: "Sistem manajemen peminjaman ruangan lengkap dengan kalender, notifikasi, dan approval workflow.",
    icon: "🏢",
    message: "Halo, saya tertarik buat web Peminjaman Ruangan.",
    features: ["Kalender Real-time", "Approval Workflow", "Notifikasi Otomatis"],
  },
  {
    id: 2,
    title: "SI Tugas Akhir",
    description: "Sistem Informasi Tugas Akhir untuk mengelola judul, dosen pembimbing, dan progress mahasiswa.",
    icon: "🎓",
    message: "Halo, saya mau tanya soal Sistem Informasi Tugas Akhir.",
    features: ["Manajemen Judul", "Tracking Progress", "Jadwal Bimbingan"],
  },
  {
    id: 3,
    title: "PPDB Sekolah",
    description: "Portal Penerimaan Peserta Didik Baru dengan seleksi otomatis dan integrasi pembayaran.",
    icon: "🏫",
    message: "Halo, saya ingin konsultasi web PPDB Sekolah.",
    features: ["Seleksi Otomatis", "Integrasi Pembayaran", "Dashboard Admin"],
  },
  {
    id: 4,
    title: "Company Profile",
    description: "Website company profile modern yang menampilkan identitas dan nilai perusahaan Anda.",
    icon: "🏛️",
    message: "Halo, saya butuh website untuk Company Profile perusahaan.",
    features: ["Desain Modern", "SEO Optimized", "Mobile Responsive"],
  },
  {
    id: 5,
    title: "Portfolio Profesional",
    description: "Website portfolio pribadi yang elegan untuk menampilkan karya dan pengalaman Anda.",
    icon: "💼",
    message: "Halo, saya ingin buat website portfolio pribadi.",
    features: ["Galeri Karya", "Animasi Halus", "Kontak Terintegrasi"],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

export default function Services() {
  const handleServiceClick = (message: string) => {
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/6281234567890?text=${encodedMessage}`, "_blank");
  };

  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 mb-4 text-sm font-medium text-orange-700 bg-orange-100 rounded-full">
            Layanan Kami
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Solusi Digital untuk
            <span className="text-orange-500"> Kebutuhan Anda</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Kami menyediakan berbagai jasa pembuatan aplikasi web yang dapat disesuaikan dengan kebutuhan bisnis Anda.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => (
            <motion.div
              key={service.id}
              variants={itemVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-white rounded-3xl p-6 shadow-lg shadow-gray-200/50 border border-orange-100 hover:shadow-xl hover:shadow-orange-200/50 transition-all cursor-pointer group"
              onClick={() => handleServiceClick(service.message)}
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {service.title}
              </h3>
              <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                {service.description}
              </p>
              <ul className="space-y-2 mb-6">
                {service.features.map((feature, index) => (
                  <li key={index} className="flex items-center text-sm text-gray-500">
                    <svg className="w-4 h-4 text-orange-500 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-orange-50 hover:bg-orange-100 text-orange-600 font-semibold py-3 px-4 rounded-2xl transition-colors flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 5.834c-.604.074-1.238-.034-1.787-.201l-.364-.106-3.188.834c-.156.042-.333.002-.437-.103-.103-.105-.14-.262-.096-.403l.834-3.188-.106-.364c-.167-.549-.275-1.183-.201-1.787.165-1.308.793-2.486 1.76-3.318l.258-.225c.186-.163.47-.145.634.04.163.185.145.47-.04.634l-.258.225c-.761.665-1.267 1.593-1.396 2.617-.054.418.025.845.12 1.197l.074.242-1.003 3.838 3.838-1.003.242.074c.352.095.779.174 1.197.12 1.024-.129 1.952-.635 2.617-1.396l.225-.258c.163-.186.449-.203.634-.04.185.164.203.449.04.634l-.225.258c-.832.967-2.01 1.595-3.318 1.76z"/>
                </svg>
                Pesan via WhatsApp
              </motion.button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
