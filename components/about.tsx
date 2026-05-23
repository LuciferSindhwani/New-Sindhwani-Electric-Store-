'use client'

import { useLanguage } from '@/lib/language-context'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export function About() {
  const { t } = useLanguage()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  }

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-secondary to-background">
      <div className="max-w-5xl mx-auto px-4">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="space-y-8"
        >
          <motion.div variants={itemVariants} className="text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
              {t.about.title}
            </h2>
            <div className="h-1 w-20 bg-accent mx-auto" />
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="grid md:grid-cols-2 gap-8 items-center"
          >
            <div>
              <p className="text-lg text-foreground leading-relaxed mb-6">
                {t.about.description}
              </p>
              <motion.div
                variants={itemVariants}
                className="bg-accent rounded-lg p-6 text-accent-foreground"
              >
                <p className="text-lg font-semibold text-center">
                  {t.about.highlight}
                </p>
              </motion.div>
            </div>
            <motion.div
              variants={itemVariants}
              className="bg-primary rounded-lg p-8 text-primary-foreground space-y-4"
            >
              <div className="space-y-2">
                <h3 className="text-2xl font-bold">20+</h3>
                <p className="text-sm opacity-90">Years of Experience</p>
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold">1000+</h3>
                <p className="text-sm opacity-90">Happy Customers</p>
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold">100%</h3>
                <p className="text-sm opacity-90">Genuine Products</p>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
