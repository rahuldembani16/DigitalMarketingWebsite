import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import FadeIn from '../components/FadeIn'

const plans = [
  {
    name: 'Logo & Branding',
    price: 1999,
    description: 'Perfect for startups and small businesses looking to establish their brand identity.',
    features: [
      'All basic features',
      'Personalized SEO strategy',
      'Social media integration',
      'Monthly analytics report',
      'Brand guidelines document',
    ],
    cta: 'Book a 15min Call',
    featured: false,
  },
  {
    name: 'Website Design',
    price: 3999,
    description: 'Comprehensive solution for businesses ready to make a strong digital presence.',
    features: [
      'Everything in Logo & Branding',
      'Custom web design',
      'E-commerce functionality',
      'Priority support',
      'Advanced analytics dashboard',
    ],
    cta: 'Book a 15min Call',
    featured: true,
  },
]

export default function PricingSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <FadeIn direction="up" delay={0}>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-text-primary">
              Find the <span className="italic">right</span> plan<br />
              for your goals
            </h2>
          </div>
        </FadeIn>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {plans.map((plan, index) => (
            <FadeIn key={plan.name} direction="up" delay={0.1 + index * 0.1}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
                className={`relative bg-white rounded-3xl p-8 shadow-card hover:shadow-card-hover transition-all h-full flex flex-col ${
                  plan.featured ? 'ring-2 ring-accent-orange' : ''
                }`}
              >
                {/* Featured Badge */}
                {plan.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="px-4 py-1 text-xs font-semibold text-white bg-accent-orange rounded-full">
                      Most Popular
                    </span>
                  </div>
                )}

                {/* Plan Name */}
                <h3 className="text-lg font-semibold text-text-primary mb-2">
                  {plan.name}
                </h3>

                {/* Price */}
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-4xl md:text-5xl font-serif font-bold text-text-primary">
                    ${plan.price}
                  </span>
                  <span className="text-text-muted">/monthly</span>
                </div>

                {/* Description */}
                <p className="text-sm text-text-secondary mb-6">
                  {plan.description}
                </p>

                {/* Features */}
                <ul className="space-y-3 mb-8 flex-grow">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-accent-orange/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-accent-orange" />
                      </div>
                      <span className="text-sm text-text-secondary">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <motion.a
                  href="#contact"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full py-3 px-6 text-center text-sm font-semibold rounded-full transition-colors ${
                    plan.featured
                      ? 'bg-accent-orange text-white hover:bg-accent-orange-hover'
                      : 'bg-cream text-text-primary hover:bg-cream/80'
                  }`}
                >
                  {plan.cta}
                </motion.a>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
