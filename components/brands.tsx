'use client'

import { useLanguage } from '@/lib/language-context'
import { brands } from '@/data/content'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const brandLogos = [
  { name: 'Havells', color: 'from-yellow-400 to-yellow-600' },
  { name: 'RIAS', color: 'from-blue-500 to-blue-700' },
  { name: 'KEI', color: 'from-red-500 to-red-700' },
  { name: 'HiFi', color: 'from-green-500 to-green-700' },
  { name: 'L&T', color: 'from-purple-500 to-purple-700' },
  { name: 'Atomberg', color: 'from-indigo-500 to-indigo-700' },
  { name: 'Kuhl', color: 'from-orange-600 to-orange-800' },
  { name: 'Philips', color: 'from-red-600 to-red-800' },
  { name: 'Sujata', color: 'from-green-600 to-green-800' },
]

export function Brands() {
  const { t } = useLanguage()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="brands" className="py-20 bg-gradient-to-b from-background to-secondary">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-12"
        >
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
              {t.brands.title}
            </h2>
            <p className="text-lg text-foreground mb-8">{t.brands.description}</p>
            <div className="h-1 w-20 bg-accent mx-auto" />
          </motion.div>

          {/* Brands Grid */}
          <motion.div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {brandLogos.map((brand, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, transition: { duration: 0.3 } }}
                className={`bg-gradient-to-br ${brand.color} rounded-xl p-8 text-white flex items-center justify-center h-32 cursor-pointer shadow-lg hover:shadow-xl transition-shadow`}
              >
                <span className="font-bold text-xl text-center">{brand.name}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
