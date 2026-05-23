'use client'

import { useLanguage } from '@/lib/language-context'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react'

export function Contact() {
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

  const whatsappLink = `https://wa.me/919877620319?text=Hello%20New%20Sindhwani%20Electric%20Store`

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4">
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
              {t.contact.title}
            </h2>
            <div className="h-1 w-20 bg-accent mx-auto" />
          </motion.div>

          {/* Content Grid */}
          <motion.div
            className="grid md:grid-cols-2 gap-8"
            variants={containerVariants}
          >
            {/* Left: Contact Info */}
            <motion.div variants={itemVariants} className="space-y-6">
              {/* Address */}
              <div className="flex gap-4 items-start">
                <MapPin className="text-accent flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="font-bold text-lg text-primary mb-2">
                    {t.contact.address}
                  </h3>
                  <p className="text-foreground opacity-80">
                    Located opposite Gobind Bansal Charitable Trust
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-4 items-start">
                <Phone className="text-accent flex-shrink-0 mt-1" size={24} />
                <div>
                  <p className="font-bold text-primary mb-1">{t.contact.phone}</p>
                  <p className="text-foreground opacity-80">Call us during business hours</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-4 items-start">
                <Mail className="text-accent flex-shrink-0 mt-1" size={24} />
                <div>
                  <p className="font-bold text-primary mb-1">{t.contact.email}</p>
                  <p className="text-foreground opacity-80">Email us anytime</p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex gap-4 items-start">
                <Clock className="text-accent flex-shrink-0 mt-1" size={24} />
                <div>
                  <p className="font-bold text-primary mb-2">{t.contact.hours.label}</p>
                  <p className="text-foreground opacity-80">{t.contact.hours.weekdays}</p>
                  <p className="text-foreground opacity-80">{t.contact.hours.sunday}</p>
                </div>
              </div>

              {/* CTA Buttons */}
              <motion.div
                className="pt-6 space-y-3"
                variants={itemVariants}
              >
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-3 bg-accent text-accent-foreground font-bold py-3 rounded-lg hover:opacity-90 transition"
                >
                  <MessageCircle size={20} />
                  {t.contact.whatsapp}
                </a>
                <a
                  href="tel:+919877620319"
                  className="w-full flex items-center justify-center gap-3 border-2 border-accent text-accent font-bold py-3 rounded-lg hover:bg-accent hover:text-accent-foreground transition"
                >
                  <Phone size={20} />
                  Call Now
                </a>
              </motion.div>
            </motion.div>

            {/* Right: Map Embed */}
            <motion.div
              variants={itemVariants}
              className="rounded-xl overflow-hidden shadow-lg h-96 md:h-full min-h-96"
            >
              <iframe
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen={true}
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3438.2890944929857!2d75.35866392346918!3d30.21237697098482!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391a20e1d1d1d1d1%3A0x1234567890abcdef!2sBarnala%2C%20Punjab%20India!5e0!3m2!1sen!2sin!4v1234567890123"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
