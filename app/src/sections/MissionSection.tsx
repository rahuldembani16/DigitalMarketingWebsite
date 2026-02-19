import FadeIn from '../components/FadeIn'

export default function MissionSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <FadeIn direction="up" delay={0}>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-text-primary leading-tight">
            We create{' '}
            <span className="relative inline-block">
              <span className="relative z-10">meaningful</span>
              <span className="absolute bottom-1 left-0 w-full h-3 bg-accent-orange/20 -z-0"></span>
            </span>{' '}
            brand experiences that connect businesses with their{' '}
            <span className="italic text-accent-orange">ideal customers.</span>
          </h2>
        </FadeIn>
      </div>
    </section>
  )
}
