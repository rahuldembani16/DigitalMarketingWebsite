import { motion } from 'framer-motion'
import { Zap, Compass, Check, Square } from 'lucide-react'

// Reusable logo card with the exact design: rounded corners, thin dark border, bottom-right hard shadow
const LogoCard = ({ children }: { children: React.ReactNode }) => (
  <div className="flex-shrink-0 flex items-center justify-center gap-3 px-10 py-7 bg-white border border-black/80 rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,0.85)] cursor-default select-none">
    {children}
  </div>
)

// Logos data rendered as inline JSX for full control
const logos = [
  // Basel
  <LogoCard key="basel">
    <div className="bg-black text-white p-0.5 rounded-[4px]">
      <Check size={22} strokeWidth={4} />
    </div>
    <span className="text-xl font-black tracking-tight text-black">Basel</span>
  </LogoCard>,
  // Product.
  <LogoCard key="product">
    <div className="relative">
      <Square size={22} strokeWidth={2.5} className="text-black/80" />
      <div className="absolute -top-1.5 -right-1.5 w-2.5 h-2.5 bg-black rounded-full"></div>
    </div>
    <span className="text-xl font-bold text-black/80">Product.</span>
  </LogoCard>,
  // Proline
  <LogoCard key="proline">
    <Zap size={24} strokeWidth={0} fill="currentColor" className="text-black/80" />
    <span className="text-xl font-bold text-black/80">Proline</span>
  </LogoCard>,
  // Trace
  <LogoCard key="trace">
    <Compass size={24} strokeWidth={2.5} className="text-black/80" />
    <span className="text-xl font-bold text-black/80">Trace</span>
  </LogoCard>,
  // Hitech
  <LogoCard key="hitech">
    <span className="text-2xl font-black text-black/70 leading-none" style={{ fontFamily: 'monospace' }}>h</span>
    <span className="text-xl font-bold text-black/80 tracking-tight">Hitech</span>
  </LogoCard>,
]

export default function LogoBar() {
  // Double the logos for seamless infinite loop
  const allLogos = [...logos, ...logos]

  return (
    <section className="py-16 bg-cream overflow-hidden">
      {/* Heading */}
      <motion.h3
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center text-lg font-serif italic font-semibold text-black mb-12"
      >
        The company we keep
      </motion.h3>

      {/* Infinite scrolling logo row */}
      <div className="relative w-full">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-cream to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-cream to-transparent z-10 pointer-events-none"></div>

        <motion.div
          className="flex gap-6 w-max"
          animate={{ x: ['0%', '-50%'] }}
          transition={{
            x: {
              duration: 25,
              repeat: Infinity,
              ease: 'linear',
            },
          }}
        >
          {allLogos.map((logo, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.3) }}
            >
              {logo}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
