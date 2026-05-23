'use client'

import { useLanguage } from '@/lib/language-context'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'

const galleryImages = [
  {
    src: '/store-1.jpg',
    alt: 'New Sindhwani Electric Store Front',
    title: 'Store Front',
  },
  {
    src: '/placeholder.jpg',
    alt: 'Premium Electrical Products',
    title: 'Products',
  },
  {
    src: '/placeholder.jpg',
    alt: 'Quality Switches and Outlets',
    title: 'Switches',
  },
  {
    src: '/placeholder.jpg',
    alt: 'Wiring and Cables',
    title: 'Wiring',
  },
  {
    src: '/placeholder.jpg',
    alt: 'Lighting Solutions',
    title: 'Lighting',
  },
  {
    src: '/placeholder.jpg',
    alt: 'Home Appliances',
    title: 'Appliances',
  },
]

export function Gallery() {
  const { t } = useLanguage()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="gallery" className="py-20 bg-secondary">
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
              {t.nav.gallery}
            </h2>
            <div className="h-1 w-20 bg-accent mx-auto" />
          </motion.div>

          {/* Gallery Grid */}
          <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, transition: { duration: 0.3 } }}
                className="relative rounded-xl overflow-hidden shadow-lg h-64 cursor-pointer group"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 flex items-end">
                  <div className="w-full bg-gradient-to-t from-black to-transparent p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-white font-bold">{image.title}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
