'use client'

import { useLanguage } from '@/lib/language-context'

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4">⚡ Sindhwani Electric</h3>
            <p className="opacity-80">Your trusted electrical goods supplier in Punjab</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4 text-lg">Quick Links</h4>
            <ul className="space-y-2 opacity-80">
              <li><a href="#home" className="hover:opacity-100 transition">Home</a></li>
              <li><a href="#about" className="hover:opacity-100 transition">About</a></li>
              <li><a href="#products" className="hover:opacity-100 transition">Products</a></li>
              <li><a href="#contact" className="hover:opacity-100 transition">Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold mb-4 text-lg">Contact</h4>
            <ul className="space-y-2 opacity-80">
              <li>Phone: {t.contact.phone}</li>
              <li>Email: {t.contact.email}</li>
              <li>{t.footer.location}</li>
            </ul>
          </div>

          {/* Follow Us */}
          <div>
            <h4 className="font-bold mb-4 text-lg">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-accent text-accent-foreground flex items-center justify-center hover:opacity-80 transition">
                f
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-accent text-accent-foreground flex items-center justify-center hover:opacity-80 transition">
                in
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-accent text-accent-foreground flex items-center justify-center hover:opacity-80 transition">
                ig
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-primary-foreground opacity-30 my-8" />

        {/* Copyright */}
        <div className="text-center opacity-80">
          <p>{t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  )
}
