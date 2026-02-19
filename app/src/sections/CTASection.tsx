import { motion } from 'framer-motion'

// Smiley sticker component
const SmileySticker = () => (
  <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-gradient-to-br from-blue-400 to-purple-400 flex items-center justify-center transform -rotate-12">
    <svg width="32" height="32" viewBox="0 0 48 48" fill="none">
      <ellipse cx="17" cy="20" rx="2.5" ry="3.5" fill="white" />
      <ellipse cx="31" cy="20" rx="2.5" ry="3.5" fill="white" />
      <path d="M14 30 Q24 38 34 30" stroke="white" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </svg>
  </div>
)

// 100! sticker component
const HundredSticker = () => (
  <div className="relative">
    <div className="bg-accent-orange text-white font-black text-3xl md:text-4xl px-5 py-3 rounded-2xl transform rotate-6 shadow-xl italic">
      100!
    </div>
  </div>
)

export default function CTASection() {
  return (
    <section id="contact" className="bg-black pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">

        {/* Pill label */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <span className="inline-flex items-center px-5 py-2 rounded-full border border-white/30 text-sm text-white/70">
            Ready to tackle your biggest challenge?
          </span>
        </motion.div>

        {/* Heading with graphics */}
        <div className="relative mb-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.15] tracking-tight"
          >
            <span className="font-sans">Let's </span>
            <span className="font-serif italic font-normal">make</span>
            <span className="font-sans"> it</span>
            {/* Smiley inline */}
            <span className="inline-block align-middle ml-3 -mt-2">
              <SmileySticker />
            </span>
            <br />
            <span className="font-serif italic font-normal">happen </span>
            <span className="font-sans font-black">together.</span>
          </motion.h2>

          {/* 100! sticker — positioned to the right */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 6 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
            className="absolute right-0 md:right-[15%] bottom-0 md:-bottom-4"
          >
            <HundredSticker />
          </motion.div>
        </div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-sm md:text-base text-white/50 max-w-md mb-8 leading-relaxed"
        >
          Transforming industries through strategic design and cutting-edge technology partnerships.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <a
            href="#"
            className="inline-flex items-center px-8 py-3.5 text-sm font-semibold text-accent-orange border-2 border-accent-orange rounded-full hover:bg-accent-orange hover:text-white transition-all duration-300"
          >
            Book a call
          </a>
        </motion.div>

      </div>
    </section>
  )
}
