import { socialLinks } from '../data/socialLinks'
import BrandAccent from '../components/BrandAccent'
import ContactForm from '../components/ContactForm'
import {
  bodyTextClass,
  containerClass,
  eyebrowClass,
  headingClass,
  sectionClass,
} from '../lib/styles'

function Contact() {
  return (
    <>
      <section className={`${sectionClass} bg-hufc-ice`}>
        <div className={containerClass}>
          <p className={`${eyebrowClass} text-hufc-blue`}>
            <BrandAccent />
            Reach Out
          </p>
          <h1 className={`m-0 ${headingClass} text-3xl text-hufc-navy lg:text-4xl`}>
            Contact Us
          </h1>
          <span className="mt-4 block h-1.5 w-16 bg-hufc-yellow" />
          <p className={`mt-4 mb-0 max-w-2xl ${bodyTextClass} text-hufc-muted`}>
            Have a question? We&apos;d love to hear from you.
          </p>

          <div className="mt-12 grid items-start gap-12 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:gap-16">
            <ContactForm />

            <aside className="space-y-10 lg:border-l-4 lg:border-hufc-yellow lg:pl-8">
              <div>
                <p className={`${eyebrowClass} text-hufc-blue`}>Email</p>
                <a
                  href="mailto:heroesunitedfc@gmail.com"
                  className="font-sans text-xl font-semibold text-hufc-navy no-underline hover:text-hufc-blue"
                >
                  heroesunitedfc@gmail.com
                </a>
                <div className="mt-5 flex gap-3">
                  {socialLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={link.name}
                      className="inline-flex h-11 w-11 items-center justify-center border-2 border-hufc-blue/20 bg-white transition-colors duration-200 hover:border-hufc-yellow hover:bg-white"
                    >
                      <img
                        src={link.image}
                        alt=""
                        className="h-6 w-6 object-contain"
                      />
                    </a>
                  ))}
                </div>
              </div>

              <div>
                <p className={`${eyebrowClass} text-hufc-blue`}>
                  Event Location
                </p>
                <p className={`m-0 ${headingClass} text-2xl text-hufc-navy`}>
                  My Possibilities Soccer Fields
                </p>
                <p className={`mt-2 mb-0 ${bodyTextClass} text-hufc-muted`}>
                  3601 Mapleshade Ln, Plano, TX 75075
                </p>
                <p className={`mt-4 mb-0 ${bodyTextClass} text-hufc-muted`}>
                  Have questions about attending? Email us at{' '}
                  <a
                    href="mailto:heroesunitedfc@gmail.com"
                    className="font-semibold text-hufc-blue underline"
                  >
                    heroesunitedfc@gmail.com
                  </a>
                  .
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}

export default Contact
