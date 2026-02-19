import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

export default function ShowcaseVideo() {
    const sectionRef = useRef<HTMLDivElement>(null)
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ['start end', 'end start'],
    })

    // Subtle parallax scale on scroll
    const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.92, 1, 0.96])

    return (
        <section ref={sectionRef} className="py-8 px-4 sm:px-6 lg:px-8 bg-cream">
            <motion.div
                style={{ scale }}
                className="max-w-6xl mx-auto"
            >
                <div className="relative w-full rounded-3xl overflow-hidden bg-[#0a1f1a] shadow-2xl" style={{ aspectRatio: '16/9' }}>
                    {/* Dark gradient background matching the image */}
                    <div className="absolute inset-0 bg-gradient-to-br from-[#0d2820] via-[#0a1f1a] to-[#061510]"></div>

                    {/* Animated 3D-style visual placeholder */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        {/* Main cylinder / device shape */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, ease: 'easeOut' }}
                            className="relative flex items-center"
                        >
                            {/* Left disc / speaker shape */}
                            <div className="relative z-10">
                                <div className="w-40 h-40 md:w-56 md:h-56 rounded-full bg-gradient-to-br from-gray-200 via-gray-100 to-white shadow-2xl flex items-center justify-center">
                                    {/* Concentric rings */}
                                    {[1, 2, 3, 4, 5].map((ring) => (
                                        <div
                                            key={ring}
                                            className="absolute rounded-full border border-gray-300/40"
                                            style={{
                                                width: `${ring * 18}%`,
                                                height: `${ring * 18}%`,
                                            }}
                                        ></div>
                                    ))}
                                    {/* Center dot */}
                                    <div className="w-3 h-3 rounded-full bg-yellow-400 shadow-lg shadow-yellow-400/50 z-10"></div>
                                </div>
                            </div>

                            {/* Center cylinder body */}
                            <div className="relative -ml-8 md:-ml-12 w-48 h-36 md:w-72 md:h-52 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 rounded-r-[2rem] shadow-xl z-0">
                                {/* Perforated holes grid */}
                                <div className="absolute right-8 md:right-12 top-1/2 -translate-y-1/2 grid grid-cols-3 gap-3 md:gap-4">
                                    {Array.from({ length: 12 }).map((_, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0 }}
                                            whileInView={{ opacity: 1 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: 0.5 + i * 0.05 }}
                                            className="w-5 h-5 md:w-7 md:h-7 rounded-full bg-gradient-to-br from-sky-300/60 to-sky-500/40 shadow-inner"
                                        ></motion.div>
                                    ))}
                                </div>

                                {/* Divider line on the body */}
                                <div className="absolute left-16 md:left-24 top-2 bottom-2 w-px bg-gray-300/60"></div>
                            </div>

                            {/* Right end cap */}
                            <div className="relative -ml-2 w-12 h-12 md:w-16 md:h-16 rounded-full bg-gradient-to-br from-gray-300 to-gray-200 shadow-lg z-0"></div>

                            {/* Ambient glow behind holes */}
                            <div className="absolute right-20 md:right-28 top-1/2 -translate-y-1/2 w-24 h-24 md:w-32 md:h-32 rounded-full bg-sky-400/10 blur-3xl"></div>
                        </motion.div>
                    </div>

                    {/* Subtle scanline/grain overlay */}
                    <div className="absolute inset-0 opacity-[0.03]" style={{
                        backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.05) 2px, rgba(255,255,255,0.05) 4px)',
                    }}></div>
                </div>
            </motion.div>
        </section>
    )
}
