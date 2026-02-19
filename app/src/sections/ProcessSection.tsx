import { motion } from 'framer-motion'
import { Search, BarChart3, Lightbulb, Hand } from 'lucide-react'

const processes = [
  {
    icon: Search,
    title: 'Explore',
    iconBg: 'bg-emerald-800',
    description: 'Dive deep into possibilities and discover your potential.',
    bullets: [
      'Defining clear objectives',
      'Deep dive into your brand',
    ],
  },
  {
    icon: BarChart3,
    title: 'Analyze',
    iconBg: 'bg-blue-500',
    description: 'Then, we convert our findings into actionable insights.',
    bullets: [
      'Understanding business goals, audience, and key messaging',
      'Nail down the purpose of your presentation',
    ],
  },
  {
    icon: Lightbulb,
    title: 'Strategies',
    iconBg: 'bg-orange-500',
    description: 'Armed with knowledge, we start building the strategy.',
    bullets: [
      'Identify the core theme and idea',
      'Setting the right narrative',
      'Draft key slides and content layout',
    ],
  },
  {
    icon: Hand,
    title: 'Execute',
    iconBg: 'bg-purple-400',
    description: 'This is where we bring our ideas to life.',
    bullets: [
      'Designing slides that reflect brand identity',
      'Collaborating with you to review every detail.',
      'Fine-tuning the final presentation.',
    ],
  },
]

export default function ProcessSection() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-cream">
      <div className="max-w-7xl mx-auto">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          {/* "We do it all" line */}
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-black leading-tight">
            We do it all
          </h2>
          {/* "with ease!" line — ease! inside a rounded bubble */}
          <div className="flex items-center justify-center gap-3 mt-1">
            {/* Small hand/fist emoji graphic */}
            <span className="text-4xl md:text-5xl">✊</span>
            <span className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-black">
              with
            </span>
            <span className="inline-flex items-center px-6 py-1 text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-black border-2 border-black rounded-full">
              ease!
            </span>
          </div>
        </motion.div>

        {/* Process Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {processes.map((process, index) => {
            const Icon = process.icon
            return (
              <motion.div
                key={process.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
                whileHover={{ y: -6 }}
                className="bg-white border border-black/80 rounded-3xl p-7 shadow-[5px_5px_0px_0px_rgba(0,0,0,0.85)] transition-all h-full flex flex-col"
              >
                {/* Icon Circle */}
                <div className={`w-14 h-14 rounded-full ${process.iconBg} flex items-center justify-center mb-6`}>
                  <Icon className="w-6 h-6 text-white" strokeWidth={2} />
                </div>

                {/* Title */}
                <h3 className="text-2xl md:text-3xl font-sans font-black text-black mb-4 tracking-tight">
                  {process.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-black/60 leading-relaxed mb-5">
                  {process.description}
                </p>

                {/* Bullet Points */}
                <ul className="space-y-2 mt-auto">
                  {process.bullets.map((bullet, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-black/70 leading-snug">
                      <span className="mt-1.5 w-1.5 h-1.5 bg-black/50 rounded-full flex-shrink-0"></span>
                      {bullet}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
