import { motion } from 'framer-motion'

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Project', href: '#work' },
  { name: 'Blog', href: '#blog' },
  { name: 'Contact', href: '#contact' },
]

export default function Footer() {
  return (
    <footer className="bg-black">
      {/* Navigation Links Row */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12"
      >
        <div className="flex flex-wrap justify-center border-t border-b border-white/10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="flex-1 min-w-[120px] py-5 text-center text-sm text-white/60 hover:text-white transition-colors border-l border-white/10 first:border-l-0 relative group"
            >
              <span className="inline-flex items-center gap-1.5">
                <span className="w-1 h-1 bg-white/40 rounded-full group-hover:bg-accent-orange transition-colors"></span>
                {link.name}
              </span>
            </a>
          ))}
        </div>
      </motion.div>

      {/* Large "Creative" Watermark */}
      <div className="overflow-hidden pb-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex items-center justify-center gap-6 px-4"
        >
          {/* Circular logo mark */}
          <div className="flex-shrink-0">
            <svg width="120" height="120" viewBox="0 0 120 120" fill="none" className="md:w-[160px] md:h-[160px]">
              <circle cx="60" cy="60" r="50" stroke="rgba(255,255,255,0.08)" strokeWidth="8" fill="none" />
              <path d="M45 40 A20 20 0 1 0 45 80" stroke="rgba(255,255,255,0.08)" strokeWidth="8" fill="none" strokeLinecap="round" />
            </svg>
          </div>
          <span
            className="text-[80px] md:text-[140px] lg:text-[180px] font-serif font-bold leading-none tracking-tight select-none"
            style={{ color: 'rgba(255,255,255,0.06)' }}
          >
            Creative
          </span>
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-6 border-t border-white/10">
          {/* Left links */}
          <div className="flex gap-6">
            <a href="#" className="text-xs text-white/40 hover:text-white/70 transition-colors underline underline-offset-2">
              Style Guide
            </a>
            <a href="#" className="text-xs text-white/40 hover:text-white/70 transition-colors underline underline-offset-2">
              Licensing
            </a>
            <a href="#" className="text-xs text-white/40 hover:text-white/70 transition-colors underline underline-offset-2">
              Changelog
            </a>
          </div>

          {/* Right credits */}
          <p className="text-xs text-white/30">
            © Template by <span className="text-white/50 font-medium">Themeflow</span> · Powered by <span className="text-white/50 font-medium">Webflow</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
