import { motion } from 'framer-motion'
import { Zap } from 'lucide-react'

// Custom Eye Component
const Eye = ({ className }: { className?: string }) => (
  <div className={`relative w-20 h-20 md:w-32 md:h-32 rounded-full overflow-hidden bg-brand-peach ${className}`}>
    <div className="absolute top-0 w-full h-1/2 bg-accent-orange z-10"></div>
    <div className="absolute bottom-1/4 right-1/4 w-3/4 h-3/4 bg-black rounded-full transform translate-x-1/4 translate-y-1/4"></div>
  </div>
)

// Star Component
const Star = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className}>
    <path
      d="M50 0 C50 35 65 50 100 50 C65 50 50 65 50 100 C50 65 35 50 0 50 C35 50 50 35 50 0 Z"
      fill="#F0ABFC"
      className="drop-shadow-lg"
    />
  </svg>
)

// Smiley Component
const Smiley = ({ className }: { className?: string }) => (
  <div className={`relative w-16 h-16 md:w-24 md:h-24 rounded-full bg-gradient-to-br from-blue-400 to-purple-400 flex items-center justify-center transform -rotate-12 ${className}`}>
    <div className="w-full h-full relative">
      {/* Eyes */}
      <div className="absolute top-1/3 left-1/4 w-2 h-4 bg-white rounded-full"></div>
      <div className="absolute top-1/3 right-1/4 w-2 h-4 bg-white rounded-full"></div>
      {/* Smile */}
      <div className="absolute bottom-1/4 left-1/4 right-1/4 h-4 border-b-4 border-white rounded-[100%]"></div>
    </div>
  </div>
)

export default function HeroSection() {
  return (
    <section id="home" className="min-h-screen pt-32 pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-cream flex flex-col items-center justify-center relative">

      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-orange/5 rounded-full blur-[120px] -z-10"></div>

      {/* Pill Label */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full border border-black/80 bg-transparent text-sm font-medium text-black">
          Creative services
          <Zap className="w-4 h-4" />
          for modern brands
        </div>
      </motion.div>

      {/* Main Headline */}
      <div className="relative text-center max-w-6xl mx-auto mb-16">

        {/* Row 1: We build */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 mb-4 md:mb-8"
        >
          {/* Smiley Absolute */}
          <motion.div
            initial={{ scale: 0, rotate: -45 }}
            animate={{ scale: 1, rotate: -12 }}
            transition={{ type: "spring", stiffness: 200, delay: 0.6 }}
            className="absolute left-[0%] md:left-[5%] top-[-20%] md:top-[-10%] z-20"
          >
            <Smiley />
          </motion.div>

          <span className="font-serif italic text-6xl md:text-8xl lg:text-9xl leading-none text-black font-thin">We build</span>

          {/* Eyes Graphics */}
          <div className="flex gap-1 mx-4">
            <Eye />
            <Eye />
          </div>

          <span className="font-sans font-bold text-6xl md:text-8xl lg:text-9xl leading-none tracking-tight text-black">brands</span>
        </motion.div>

        {/* Row 2: that stand out */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative flex flex-wrap items-center justify-center"
        >
          <span className="font-sans font-bold text-6xl md:text-8xl lg:text-9xl leading-none tracking-tight text-black relative z-10">
            that stand out
          </span>

          {/* Star Graphic */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -right-8 md:-right-24 top-1/2 -translate-y-1/2 w-16 h-16 md:w-32 md:h-32 z-0"
          >
            <Star className="w-full h-full text-brand-purple" />
          </motion.div>
        </motion.div>

      </div>

      {/* Subtext */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto text-center leading-relaxed mb-32"
      >
        We design brands that become your favorites and digital experiences that keep you coming back.
      </motion.p>

    </section>
  )
}
