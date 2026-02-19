import { motion } from 'framer-motion'
import { ArrowRight, BookOpen } from 'lucide-react'
import FadeIn from '../components/FadeIn'

const posts = [
  {
    title: 'Stories ideas and insights from our creative studio',
    category: 'Design',
    date: 'September 8, 2025',
    image: '/assets/blog-team.jpg',
  },
  {
    title: 'Latest design insights and industry trends from experts',
    category: 'Design',
    date: 'September 8, 2025',
    image: '/assets/blog-design.jpg',
  },
  {
    title: 'Creative inspiration tips and trends from our team',
    category: 'Design',
    date: 'September 8, 2025',
    image: '/assets/blog-workspace.jpg',
  },
]

export default function BlogSection() {
  return (
    <section id="blog" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <FadeIn direction="up" delay={0}>
          <div className="flex items-center justify-center gap-2 mb-12">
            <BookOpen className="w-6 h-6 md:w-8 md:h-8 text-accent-orange" />
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-text-primary">
              The studio journal
            </h2>
          </div>
        </FadeIn>

        {/* Blog Posts */}
        <div className="space-y-8">
          {posts.map((post, index) => (
            <FadeIn key={post.title} direction="up" delay={0.1 + index * 0.1}>
              <motion.a
                href="#"
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
                className="group flex flex-col md:flex-row gap-6 bg-white rounded-2xl p-4 shadow-card hover:shadow-card-hover transition-all"
              >
                {/* Image */}
                <div className="relative w-full md:w-48 h-48 md:h-32 rounded-xl overflow-hidden flex-shrink-0">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Content */}
                <div className="flex flex-col justify-center flex-grow py-2">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xs font-medium text-accent-orange">{post.category}</span>
                    <span className="text-xs text-text-muted">{post.date}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-text-primary mb-3 group-hover:text-accent-orange transition-colors">
                    {post.title}
                  </h3>
                  <div className="flex items-center gap-2 text-sm font-medium text-text-secondary group-hover:text-accent-orange transition-colors">
                    Read more
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </motion.a>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
