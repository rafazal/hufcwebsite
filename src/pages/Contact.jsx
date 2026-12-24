import ContactForm from '../components/ContactForm'
import SocialIcon from '../components/SocialIcon'
import { socialLinks } from '../data/socialLinks'
import {
  bodyTextClass,
  containerClass,
  eyebrowClass,
  headingClass,
} from '../lib/styles'
import { usePageMeta } from '../lib/usePageMeta'

const CONTACT_EMAIL = 'heroesunitedfc@gmail.com'

const findLink = (name) => socialLinks.find((link) => link.name === name).href

const moreSocials = socialLinks.filter((link) => link.name === 'LinkedIn')

const stayConnected = [
  {
    name: 'Email',
    label: 'Email Us',
    href: `mailto:${CONTACT_EMAIL}`,
    linkText: CONTACT_EMAIL,
    description:
      'Send us a message anytime. We usually reply within a few days.',
    external: false,
  },
  {
    name: 'Instagram',
    label: 'Instagram',
    href: findLink('Instagram'),
    linkText: '@heroes_united_fc',
    description:
      'Follow along for game day moments, practice updates, and club news.',
    external: true,
  },
  {
    name: 'Facebook',
    label: 'Facebook',
    href: findLink('Facebook'),
    linkText: 'Heroes United FC',
    description:
      'Find event announcements, photos, and updates for families.',
    external: true,
  },
  {
    name: 'GroupMe',
    label: 'GroupMe',
    href: findLink('GroupMe'),
    linkText: 'Join our GroupMe',
    description:
      'Jump into our group chat for quick updates and to connect with other families.',
    external: true,
  },
]

function Contact() {
  usePageMeta({
    title: 'Contact',
    description:
      'Get in touch with Heroes United FC about playing, volunteering, partnerships, or general questions.',
  })
  return (
    <>
      <section className="bg-hufc-ice pt-10 pb-14 lg:pt-14 lg:pb-20">
        <div className={containerClass}>
          <p className={`${eyebrowClass} text-hufc-blue-dark`}>
            Reach Out
          </p>
          <h1
            className={`m-0 ${headingClass} text-3xl text-hufc-navy lg:text-4xl`}
          >
            Contact Us
          </h1>
          <span className="mt-3 block h-1.5 w-16 bg-hufc-yellow" />
          <p className={`mt-3 mb-0 max-w-2xl ${bodyTextClass} text-hufc-muted`}>
            Have a question? We&apos;d love to hear from you.
          </p>

          <div className="mt-8 grid items-start gap-10 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:gap-12">
            <ContactForm />

            <aside className="space-y-8 lg:border-l-4 lg:border-hufc-yellow lg:pl-8">
              <div>
                <p className={`${eyebrowClass} text-hufc-blue-dark`}>Stay Connected</p>
                <ul className="m-0 list-none space-y-6 p-0">
                  {stayConnected.map((item) => (
                    <li key={item.name} className="flex gap-3">
                      <span
                        className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center text-hufc-blue"
                        aria-hidden="true"
                      >
                        <SocialIcon name={item.name} className="h-5 w-5 lg:h-6 lg:w-6" />
                      </span>
                      <div>
                        <p
                          className={`m-0 ${headingClass} text-base text-hufc-navy lg:text-lg`}
                        >
                          {item.label}
                        </p>
                        <a
                          href={item.href}
                          {...(item.external
                            ? {
                                target: '_blank',
                                rel: 'noopener noreferrer',
                              }
                            : {})}
                          className="mt-0.5 inline-block font-sans text-sm font-semibold text-hufc-blue-dark lg:text-base no-underline hover:text-hufc-navy"
                        >
                          {item.linkText}
                        </a>
                        <p
                          className="mt-1.5 mb-0 text-sm leading-relaxed text-hufc-muted lg:text-base"
                        >
                          {item.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>

                <p className="mt-6 mb-3 font-sans text-sm font-semibold text-hufc-muted lg:text-base">
                  Also find us on
                </p>
                <ul className="m-0 flex list-none flex-wrap gap-3 p-0">
                  {moreSocials.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={link.ariaLabel}
                        className="inline-flex items-center gap-2 rounded-md border-2 border-hufc-blue/20 bg-white px-3 py-2 font-sans text-sm font-semibold text-hufc-navy no-underline transition-colors duration-200 hover:border-hufc-blue hover:text-hufc-blue-dark lg:text-base"
                      >
                        <SocialIcon name={link.name} className="h-4 w-4 lg:h-5 lg:w-5" />
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className={`${eyebrowClass} text-hufc-blue-dark`}>
                  Event Location
                </p>
                <p className={`m-0 ${headingClass} text-xl text-hufc-navy lg:text-2xl`}>
                  My Possibilities Soccer Fields
                </p>
                <p className="mt-2 mb-0 text-base leading-relaxed text-hufc-muted lg:text-lg">
                  3601 Mapleshade Ln, Plano, TX 75075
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
