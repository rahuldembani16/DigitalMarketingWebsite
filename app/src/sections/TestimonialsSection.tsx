import { motion } from 'framer-motion'
import { Star, Heart } from 'lucide-react'
import FadeIn from '../components/FadeIn'

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'CEO at TechFlow',
    avatar: '/assets/avatar-sarah.png',
    quote: 'Amazing work! Our brand finally feels authentic and our sales doubled.',
    rating: 5,
  },
  {
    name: 'Mike Rodriguez',
    role: 'Founder at StartupX',
    avatar: '/assets/avatar-mike.png',
    quote: 'They transformed our outdated website into something beautiful and highly functional.',
    rating: 5,
  },
  {
    name: 'Emma Park',
    role: 'Marketing Director',
    avatar: '/assets/avatar-emma.png',
    quote: 'Professional team with stunning results. Customer engagement increased dramatically after launch.',
    rating: 5,
  },
]

export default function TestimonialsSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <FadeIn direction="up" delay={0}>
          <div className="flex items-center justify-center gap-2 mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-text-primary">
              Read the love notes
            </h2>
            <Heart className="w-6 h-6 md:w-8 md:h-8 text-accent-orange fill-accent-orange" />
          </div>
        </FadeIn>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <FadeIn key={testimonial.name} direction="up" delay={0.1 + index * 0.1}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-all h-full"
              >
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-accent-yellow fill-accent-yellow" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-text-primary mb-6 leading-relaxed">
                  "{testimonial.quote}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-sm font-semibold text-text-primary">
                      {testimonial.name}
                    </p>
                    <p className="text-xs text-text-muted">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
