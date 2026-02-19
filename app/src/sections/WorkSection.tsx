import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import FadeIn from '../components/FadeIn'

const tags = ['Brand Identity', 'E-commerce', 'UI/UX Design']

export default function WorkSection() {
  return (
    <section id="work" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <FadeIn direction="up" delay={0}>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-text-primary mb-4">
              We do some{' '}
              <span className="relative inline-block">
                <span className="relative z-10">great</span>
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 100 12" preserveAspectRatio="none">
                  <path
                    d="M0 8 Q 25 0, 50 8 T 100 8"
                    fill="none"
                    stroke="#F97316"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{' '}
              work
            </h2>
          </div>
        </FadeIn>

        {/* Project Card */}
        <FadeIn direction="up" delay={0.2}>
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-3xl shadow-card hover:shadow-card-hover overflow-hidden transition-shadow"
          >
            <div className="grid md:grid-cols-2 gap-0">
              {/* Image */}
              <div className="relative overflow-hidden group">
                <img
                  src="/assets/project-sweater.jpg"
                  alt="SeasonsGree Project"
                  className="w-full h-64 md:h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <h3 className="text-2xl md:text-3xl font-serif font-bold text-text-primary mb-4">
                  SeasonsGree
                </h3>
                <p className="text-text-secondary mb-6 leading-relaxed">
                  We helped SeasonsGree with a complete brand refresh, an intuitive e-commerce 
                  experience, and a user-friendly new website that increased their online sales by 150%.
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {tags.map((tag, index) => (
                    <motion.span
                      key={tag}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      className="px-4 py-1.5 text-xs font-medium text-text-secondary bg-cream rounded-full"
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>

                {/* View Project Link */}
                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-accent-orange hover:text-accent-orange-hover transition-colors group"
                >
                  View Project
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </motion.div>
        </FadeIn>
      </div>
    </section>
  )
}
