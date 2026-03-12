"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const projects = [
  {
    id: 1,
    title: "Sistem Ruang Kita",
    year: "2024",
    category: "Peminjaman Ruangan",
    description: "Aplikasi manajemen peminjaman 50+ ruangan rapat untuk instansi pemerintah dengan fitur approval multi-level.",
    color: "from-blue-500 to-blue-600",
    bgColor: "bg-blue-50",
  },
  {
    id: 2,
    title: "Akademika Pro",
    year: "2024",
    category: "SI Tugas Akhir",
    description: "Sistem Informasi Tugas Akhir yang digunakan oleh fakultas teknik di universitas swasta terkemuka.",
    color: "from-purple-500 to-purple-600",
    bgColor: "bg-purple-50",
  },
  {
    id: 3,
    title: "SmartPPDB",
    year: "2023",
    category: "PPDB Sekolah",
    description: "Portal pendaftaran siswa baru dengan fitur seleksi otomatis dan integrasi pembayaran virtual account.",
    color: "from-green-500 to-green-600",
    bgColor: "bg-green-50",
  },
  {
    id: 4,
    title: "ArchiBuild Profile",
    year: "2023",
    category: "Company Profile",
    description: "Website profile modern untuk firma arsitek dengan galeri interaktif dan animasi yang memukau.",
    color: "from-orange-500 to-orange-600",
    bgColor: "bg-orange-50",
  },
];

const categories = ["Semua", "Peminjaman Ruangan", "SI Tugas Akhir", "PPDB Sekolah", "Company Profile", "Portfolio"];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.4,
    },
  },
};

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("Semua");

  const filteredProjects = activeFilter === "Semua"
    ? projects
    : projects.filter((project) => project.category === activeFilter);

  return (
    <section id="portfolio" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-2 mb-4 text-sm font-medium text-orange-700 bg-orange-100 rounded-full">
            Portofolio
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Proyek yang Telah
            <span className="text-orange-500"> Kami Kerjakan</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Lihat beberapa contoh proyek yang telah berhasil kami deliver untuk klien kami.
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveFilter(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeFilter === category
                  ? "bg-orange-500 text-white shadow-lg shadow-orange-500/30"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              layout
              whileHover={{ scale: 1.02 }}
              className="group relative overflow-hidden rounded-3xl bg-white border border-gray-100 shadow-lg hover:shadow-xl transition-all"
            >
              {/* Project Image Placeholder */}
              <div className={`h-48 ${project.bgColor} flex items-center justify-center relative overflow-hidden`}>
                <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-10 group-hover:opacity-20 transition-opacity`} />
                <div className="text-6xl transform group-hover:scale-110 transition-transform duration-500">
                  {project.category === "Peminjaman Ruangan" && "🏢"}
                  {project.category === "SI Tugas Akhir" && "🎓"}
                  {project.category === "PPDB Sekolah" && "🏫"}
                  {project.category === "Company Profile" && "🏛️"}
                  {project.category === "Portfolio" && "💼"}
                </div>
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-medium text-gray-700">
                    {project.year}
                  </span>
                </div>
              </div>

              {/* Project Info */}
              <div className="p-6">
                <span className="text-xs font-medium text-orange-500 uppercase tracking-wider">
                  {project.category}
                </span>
                <h3 className="text-xl font-bold text-gray-900 mt-2 mb-3 group-hover:text-orange-500 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {project.description}
                </p>
                <div className="flex items-center text-orange-500 font-medium text-sm group-hover:gap-2 transition-all">
                  <span>Lihat Detail</span>
                  <svg className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
