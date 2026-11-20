'use client'

import { motion } from 'framer-motion'
import Container from '@/components/ui/Container'
import { ArrowRight } from 'lucide-react'

// The executive brief that used to open from here was an internal document and has been taken
// down (2026-11-20). The card now points only at the public website.
const SITE_URL = 'https://loveisahabit.org'

export default function CareConsoleModule() {
  const tags = ['Care coordination', 'Nonprofit-built', 'Live pilot']

  return (
    <section id="care-console" className="py-20 relative">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-2xl border border-dark-border bg-dark-surface/50 backdrop-blur-s p-6 sm:p-10 group hover:border-blue-primary/30 transition-all duration-300"
        >
          {/* soft ambient glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-gradient-to-br from-blue-primary/20 to-green-primary/20 blur-3xl"
          />

          <div className="relative">
            <p className="text-sm font-semibold tracking-widest uppercase text-blue-primary mb-3">
              Love is a Habit &middot; Flagship Initiative
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-white mb-4">
              The Care Coordination Console
            </h2>
            <p className="text-base sm:text-lg text-gray-medium max-w-3xl leading-relaxed mb-6">
              A platform I&rsquo;m building to fix how people find mental-health care &mdash; connecting crisis
              lines, practices, and doctors so no one falls through the cracks.
            </p>

            <div className="flex flex-wrap gap-2 mb-8">
              {tags.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 text-xs rounded-full border border-green-primary/30 bg-green-primary/10 text-green-primary"
                >
                  {t}
                </span>
              ))}
            </div>

            <a
              href={SITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg font-medium px-6 py-3 text-base bg-gradient-to-r from-blue-primary to-green-primary text-white transition-all duration-300 hover:shadow-lg hover:shadow-blue-primary/25 hover:scale-105"
            >
              Visit Love Is A Habit
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
