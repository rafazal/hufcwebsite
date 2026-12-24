export const GROUPME_URL = 'https://groupme.com/join_group/102940503/XepDbJFn'

// `inNav`: shown in the navbar and phone menu (keep this to the active accounts).
// Every link is shown in the footer. An X icon is ready in SocialIcon.jsx; add
// { name: 'X', href: 'https://x.com/heroesunited_fc', ariaLabel: 'X' } here if
// the account becomes active.
export const socialLinks = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/heroes_united_fc/?hl=en',
    ariaLabel: 'Instagram',
    inNav: true,
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=100085089972023',
    ariaLabel: 'Facebook',
    inNav: true,
  },
  {
    name: 'GroupMe',
    href: GROUPME_URL,
    ariaLabel: 'Join our GroupMe',
    title: 'Join our GroupMe',
    inNav: true,
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/heroes-united-fc',
    ariaLabel: 'LinkedIn',
  },
]
