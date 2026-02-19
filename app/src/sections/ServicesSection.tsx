import { motion } from 'framer-motion'
import { ArrowRight, Palette, Code, Target, TrendingUp } from 'lucide-react'
import FadeIn from '../components/FadeIn'

const services = [
  { name: 'UI/UX Design', icon: Palette },
  { name: 'Web Development', icon: Code },
  { name: 'Brand Strategy', icon: Target },
  { name: 'Digital Marketing', icon: TrendingUp },
]

export default function ServicesSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-navy">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Column - Content */}
          <div>
            <FadeIn direction="up" delay={0}>
              {/* Team Photo Pill */}
              <div className="mb-6">
                <img
                  src="/assets/team-pill.png"
                  alt="Our Team"
                  className="w-32 h-12 object-cover rounded-full"
                />
              </div>

              <p className="text-white/60 text-sm mb-2">We'd love to hear from you!</p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-white mb-6">
                How can we<br />help you?
              </h2>
              <p className="text-white/70 mb-8 leading-relaxed max-w-md">
                We help ambitious businesses like yours generate more profits 
                by building awareness, driving web traffic, and creating meaningful 
                connections with your audience.
              </p>

              <motion.a
                href="#contact"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center px-6 py-3 text-sm font-semibold text-navy bg-white rounded-full hover:bg-white/90 transition-colors"
              >
                Book a call
              </motion.a>
            </FadeIn>
          </div>

          {/* Right Column - Services List */}
          <div className="space-y-4">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <FadeIn key={service.name} direction="left" delay={0.1 + index * 0.1}>
                  <motion.a
                    href="#"
                    whileHover={{ x: 8 }}
                    transition={{ duration: 0.2 }}
                    className="group flex items-center justify-between p-5 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/10 hover:border-white/20 transition-all"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-white/70" />
                      </div>
                      <span className="text-lg font-medium text-white">{service.name}</span>
                    </div>
                    <ArrowRight className="w-5 h-5 text-white/40 group-hover:text-white group-hover:translate-x-1 transition-all" />
                  </motion.a>
                </FadeIn>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
