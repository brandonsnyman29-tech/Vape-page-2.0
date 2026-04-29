import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function VaporAeLanding() {
  const [isVerified, setIsVerified] = useState(false);

  useEffect(() => {
    const verified = localStorage.getItem("ageVerified");
    if (verified === "true") setIsVerified(true);
  }, []);

  const handleVerify = () => {
    localStorage.setItem("ageVerified", "true");
    setIsVerified(true);
  };

  return (
    <div className="bg-black text-white font-sans overflow-x-hidden">

      {/* AGE VERIFICATION POPUP */}
      {!isVerified && (
        <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-[#121218] p-8 rounded-2xl text-center max-w-md"
          >
            <h2 className="text-2xl font-bold mb-4">Age Verification</h2>
            <p className="text-gray-400 mb-6">
              You must be of legal smoking age to enter this site.
            </p>
            <div className="flex gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="px-6 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-cyan-400"
                onClick={handleVerify}
              >
                I am 18+
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="px-6 py-2 rounded-lg border border-gray-500"
                onClick={() => window.location.href = "https://google.com"}
              >
                Exit
              </motion.button>
            </div>
          </motion.div>
        </div>
      )}

      {/* HERO */}
      <section className="h-screen flex flex-col items-center justify-center text-center px-4">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold tracking-widest bg-gradient-to-r from-purple-500 to-cyan-400 text-transparent bg-clip-text"
        >
          VAPORAE
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-4 text-gray-300 text-lg max-w-xl"
        >
          Vape Beyond Ordinary. Premium devices. Elevated flavor.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-6 flex gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-cyan-400"
          >
            Shop Now
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 rounded-xl border border-gray-500 hover:border-cyan-400"
          >
            Explore
          </motion.button>
        </motion.div>
      </section>

      {/* PRODUCTS */}
      <section className="py-16 px-6">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold text-center mb-10"
        >
          Featured Products
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {[1, 2, 3].map((item, index) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ scale: 1.05 }}
              className="bg-[#121218] p-6 rounded-2xl hover:shadow-lg hover:shadow-purple-500/20"
            >
              <div className="h-40 bg-gray-800 rounded mb-4" />
              <h3 className="text-xl font-semibold">Product {item}</h3>
              <p className="text-gray-400">$49.99</p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="mt-4 w-full py-2 rounded-lg bg-gradient-to-r from-purple-500 to-cyan-400"
              >
                Add to Cart
              </motion.button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* BRAND STRIP */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="text-center py-10 border-t border-b border-gray-800"
      >
        <p className="tracking-widest text-gray-400">
          PRECISION • FLAVOR • POWER
        </p>
      </motion.section>

      {/* WHY SECTION */}
      <section className="py-16 px-6 grid md:grid-cols-3 gap-8 text-center">
        {[
          { title: "Premium Quality", desc: "Built for performance." },
          { title: "Trusted Design", desc: "Engineered reliability." },
          { title: "Bold Style", desc: "Stand out always." }
        ].map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            whileHover={{ scale: 1.05 }}
            className="p-6 bg-[#121218] rounded-2xl"
          >
            <h3 className="text-xl font-bold mb-2">{item.title}</h3>
            <p className="text-gray-400">{item.desc}</p>
          </motion.div>
        ))}
      </section>

      {/* CTA */}
      <motion.section
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="py-20 text-center"
      >
        <h2 className="text-4xl font-bold mb-4">
          Experience Flavor Redefined
        </h2>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="px-8 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-cyan-400"
        >
          Shop Now
        </motion.button>
      </motion.section>

      {/* FOOTER */}
      <footer className="py-10 text-center text-gray-500 border-t border-gray-800">
        <p>© VAPORAE — Vape Beyond Ordinary</p>
      </footer>
    </div>
  );
}
