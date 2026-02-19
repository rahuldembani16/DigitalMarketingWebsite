import { motion } from 'framer-motion'
import CountUp from '../components/CountUp'

// Smiley face SVG component
const Smiley = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
    <circle cx="24" cy="24" r="22" stroke="black" strokeWidth="2.5" fill="none" />
    {/* Left eye */}
    <ellipse cx="17" cy="20" rx="2.5" ry="4" fill="black" />
    {/* Right eye */}
    <ellipse cx="31" cy="20" rx="2.5" ry="4" fill="black" />
    {/* Smile */}
    <path d="M14 30 Q24 40 34 30" stroke="black" strokeWidth="2.5" fill="none" strokeLinecap="round" />
  </svg>
)

// Ticket graphic — two overlapping orange cards with smileys
const TicketGraphic = () => (
  <div className="relative w-56 h-40 ml-4 mt-4">
    {/* Back card (tilted left) */}
    <div className="absolute left-0 top-2 w-28 h-32 bg-accent-orange rounded-xl transform -rotate-6 flex items-center justify-center shadow-md">
      <Smiley />
    </div>
    {/* Front card (tilted right) */}
    <div className="absolute left-14 top-0 w-28 h-32 bg-accent-orange rounded-xl transform rotate-6 flex items-center justify-center shadow-md z-10">
      <Smiley />
    </div>
    {/* Pin / star at top */}
    <div className="absolute right-8 -top-2 z-20">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="black">
        <path d="M12 0 C12 8 16 12 24 12 C16 12 12 16 12 24 C12 16 8 12 0 12 C8 12 12 8 12 0 Z" />
      </svg>
    </div>
  </div>
)

const stats = [
  { value: 172, suffix: '+', label: 'Digital projects launched' },
  { value: 500, suffix: 'Min $', label: 'Years total income of our clients' },
  { value: 100, suffix: '%', label: 'Globally collaborative team' },
  { value: 612, suffix: '+', label: 'Completed project' },
]

export default function AboutSection() {
  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 bg-cream">
      <div className="max-w-7xl mx-auto">

        {/* Top Section — two columns */}
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 mb-24">

          {/* Left Column — title, subtitle, graphic */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl md:text-6xl font-sans font-black text-black mb-4 tracking-tight"
            >
              About us
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-base text-black/70 max-w-[220px] mb-8 leading-snug"
            >
              We transform ourselves to transform your business.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -20 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, type: "spring", stiffness: 150 }}
            >
              <TicketGraphic />
            </motion.div>
          </div>

          {/* Right Column — large serif heading */}
          <div className="flex items-start">
            <motion.h3
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="text-4xl md:text-5xl lg:text-[3.5rem] font-serif font-bold text-black leading-[1.15] tracking-tight"
            >
              We create meaningful brand experiences that connect businesses with their ideal customers.
            </motion.h3>
          </div>

        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className={`py-8 px-6 lg:px-8 ${index !== 0 ? 'border-l border-black/15' : ''
                }`}
            >
              <div className="flex items-start mb-10">
                <span className="text-7xl md:text-8xl font-sans font-black text-black tracking-tighter leading-none">
                  <CountUp end={stat.value} duration={2} />
                </span>
                <span className="text-base font-medium text-black/50 mt-2 ml-1 whitespace-nowrap">
                  {stat.suffix}
                </span>
              </div>
              <p className="text-sm text-black/60 leading-snug max-w-[180px]">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
