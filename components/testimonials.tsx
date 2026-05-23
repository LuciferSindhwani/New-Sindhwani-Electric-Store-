'use client'

import { useLanguage } from '@/lib/language-context'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export function Testimonials() {
  const { t } = useLanguage()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-b from-secondary to-background">
      <div className="max-w-5xl mx-auto px-4">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="space-y-12"
        >
          {/* Header */}
          <motion.div variants={itemVariants} className="text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
              {t.testimonials.heading}
            </h2>
            <div className="h-1 w-20 bg-accent mx-auto" />
          </motion.div>

          {/* Reviews Grid */}
          <motion.div
            className="grid md:grid-cols-3 gap-6"
            variants={containerVariants}
          >
            {t.testimonials.reviews.map((review, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -8 }}
                className="bg-card border border-border rounded-xl p-8 shadow-lg hover:shadow-xl transition-all"
              >
                {/* Avatar */}
                <div className="text-5xl mb-4">{review.avatar}</div>

                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <span key={i} className="text-2xl text-accent">
                      ★
                    </span>
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-foreground mb-6 italic">
                  &quot;{review.text}&quot;
                </p>

                {/* Author Info */}
                <div className="border-t border-border pt-4">
                  <p className="font-bold text-primary">{review.name}</p>
                  <p className="text-sm text-muted-foreground">{review.location}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
