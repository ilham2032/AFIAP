import { Link } from 'react-router'
import { contactInfo } from '../data/site'
import { useLanguage } from '../hooks/useLanguage'

type LegalSection = {
  title: string
  paragraphs: string[]
  bullets?: string[]
}

const sections: LegalSection[] = [
  {
    title: 'Introduction',
    paragraphs: [
      'AFIAP ("we", "us", or "our") operates the AFIAP website and related services, including account features and partner programs. This Privacy Policy explains how we collect, use, store, and protect your personal information when you use our platform.',
      'By accessing or using our services, you agree to the practices described in this policy. If you do not agree, please do not use our website or services.',
    ],
  },
  {
    title: 'Information we collect',
    paragraphs: ['We may collect the following types of information depending on how you interact with AFIAP:'],
    bullets: [
      'Account information: name, surname, date of birth, email address, and password when you register.',
      'Contact and inquiry data: messages, email, and details you submit through contact or partner application forms.',
      'Usage information: pages visited, features used, and general interaction with our website and account center.',
      'Technical data: browser type, device information, IP address, and cookies used for security and basic analytics.',
    ],
  },
  {
    title: 'How we use your information',
    paragraphs: ['We use collected information to:'],
    bullets: [
      'Provide, maintain, and improve our website and services.',
      'Create and manage user accounts and authenticate access to the account center.',
      'Respond to inquiries, support requests, and partner applications.',
      'Send service-related communications, such as account updates or responses to your messages.',
      'Protect the security of our platform and prevent fraud or misuse.',
      'Comply with applicable legal obligations in Azerbaijan and other relevant jurisdictions.',
    ],
  },
  {
    title: 'How we share information',
    paragraphs: [
      'We do not sell your personal information. We may share data only in limited circumstances:',
    ],
    bullets: [
      'With trusted service providers who help us operate the website (hosting, email delivery, analytics) under strict confidentiality obligations.',
      'When required by law, regulation, legal process, or governmental request.',
      'To protect the rights, safety, and security of AFIAP, our users, or others.',
      'With your consent or at your direction, such as when you ask us to contact a third party on your behalf.',
    ],
  },
  {
    title: 'Data retention',
    paragraphs: [
      'We retain personal information only for as long as necessary to fulfill the purposes described in this policy, unless a longer retention period is required or permitted by law. Account data is kept while your account is active and for a reasonable period after deletion requests are processed.',
    ],
  },
  {
    title: 'Cookies and similar technologies',
    paragraphs: [
      'We use cookies and similar technologies to keep you signed in, remember preferences, and understand how visitors use our site. You can control cookies through your browser settings. Disabling cookies may limit some features, such as staying logged in to your account.',
    ],
  },
  {
    title: 'Your rights and choices',
    paragraphs: [
      'Depending on applicable law, you may have the right to access, update, or correct your personal information through account settings or by contacting us; request deletion of your account and associated personal data; withdraw consent where processing is based on consent; and object to or restrict certain processing activities.',
      'To exercise these rights, contact us using the details below. We will respond within a reasonable timeframe.',
    ],
  },
  {
    title: 'Children\'s privacy',
    paragraphs: [
      'Our services are not directed to children under 16. We do not knowingly collect personal information from children. If you believe a child has provided us with personal data, please contact us so we can take appropriate action.',
    ],
  },
  {
    title: 'International users',
    paragraphs: [
      'AFIAP is based in Azerbaijan. If you access our services from outside Azerbaijan, your information may be transferred and processed in Azerbaijan or other countries where our service providers operate, subject to appropriate safeguards.',
    ],
  },
  {
    title: 'Changes to this policy',
    paragraphs: [
      'We may update this Privacy Policy from time to time. The revised version will be posted on this page with an updated effective date. Continued use of our services after changes constitutes acceptance of the updated policy.',
    ],
  },
  {
    title: 'Contact us',
    paragraphs: [
      `If you have questions about this Privacy Policy or how we handle your data, contact us at ${contactInfo.email} or ${contactInfo.phone}. Our office is located in ${contactInfo.location}.`,
    ],
  },
]

const PrivacyPolicy = () => {
  const { t } = useLanguage()

  return (
    <>
      <section className="bg-[#0a1628]">
        <div className="mx-auto max-w-[1170px] px-5 py-14 lg:px-6 lg:py-16">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-400">{t('Legal')}</p>
          <h1 className="font-display mt-3 text-4xl text-white sm:text-5xl">{t('Privacy Policy')}</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-blue-200">
            {t('How AFIAP collects, uses, and protects your personal information.')}
          </p>
          <p className="mt-3 text-sm text-blue-300">{t('Effective date: August 31, 2026')}</p>
        </div>
      </section>

      <section className="bg-white px-5 py-16 lg:px-6 lg:py-20">
        <div className="mx-auto max-w-3xl">
          <div className="space-y-10">
            {sections.map((section) => (
              <article key={section.title}>
                <h2 className="text-xl font-bold text-[#0a1628]">{t(section.title)}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 48)} className="mt-4 text-sm leading-7 text-slate-600">
                    {section.title === 'Contact us' ? (
                      <>
                        {t('If you have questions about this Privacy Policy or how we handle your data, contact us at')}{' '}
                        {contactInfo.email} {t('or')} {contactInfo.phone}. {t('Our office is located in')}{' '}
                        {t(contactInfo.location)}.
                      </>
                    ) : t(paragraph)}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="mt-4 space-y-2">
                    {section.bullets.map((item) => (
                      <li key={item} className="flex gap-3 text-sm leading-7 text-slate-600">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-700" />
                        <span>{t(item)}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>

          <div className="mt-12 rounded-xl border border-blue-100 bg-[#f4f7fc] p-6">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-700">{t('Related')}</p>
            <p className="mt-2 text-sm text-slate-600">
              {t('Please also read our')}{' '}
              <Link to="/terms-of-use" className="font-semibold text-blue-800 hover:underline">
                {t('Terms of Use')}
              </Link>
              . {t('Questions?')}{' '}
              <Link to="/contact" className="font-semibold text-blue-800 hover:underline">
                {t('Contact us')}
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  )
}

export default PrivacyPolicy
