import { useState } from 'react'
import BrandAccent from './BrandAccent'
import { faqItems } from '../data/faq'
import { bodyTextClass, containerClass, eyebrowClass, headingClass, sectionClass } from '../lib/styles'

function FAQ() {
  const [openIndexes, setOpenIndexes] = useState(() => new Set())

  const toggleItem = (index) => {
    setOpenIndexes((current) => {
      const next = new Set(current)
      if (next.has(index)) {
        next.delete(index)
      } else {
        next.add(index)
      }
      return next
    })
  }

  return (
    <section id="faq" className={`${sectionClass} bg-hufc-navy text-white`}>
      <div className={containerClass}>
        <p className={`${eyebrowClass} text-hufc-yellow`}>
          <BrandAccent light />
          Sideline Notes
        </p>
        <h2 className={`m-0 max-w-xl ${headingClass} text-3xl lg:text-4xl`}>
          Frequently Asked Questions
        </h2>
        <span className="mt-4 mb-10 block h-1.5 w-16 bg-hufc-yellow" />

        <div className="max-w-3xl">
          {faqItems.map((item, index) => {
            const isOpen = openIndexes.has(index)

            return (
              <div
                key={item.question}
                className={`border-b border-white/20 ${
                  isOpen ? 'border-l-4 border-l-hufc-yellow' : 'border-l-4 border-l-transparent'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(index)}
                  className="flex w-full items-center justify-between gap-4 py-4 pr-2 pl-4 text-left transition-colors duration-200 hover:bg-white/5"
                  aria-expanded={isOpen}
                >
                  <h3 className="m-0 font-display text-xl font-bold sm:text-2xl">{item.question}</h3>
                  <span
                    className={`shrink-0 text-xl font-bold text-hufc-yellow transition-transform duration-200 ${
                      isOpen ? 'rotate-45' : ''
                    }`}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </button>

                <div
                  className={`grid transition-[grid-template-rows] duration-200 ease-out ${
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className={`m-0 px-4 pb-5 font-sans font-normal ${bodyTextClass} text-white/80`}>
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default FAQ
