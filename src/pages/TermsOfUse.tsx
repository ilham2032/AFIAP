import { Link } from 'react-router'
import { contactInfo } from '../data/site'

type LegalSection = {
  title: string
  paragraphs: string[]
  bullets?: string[]
}

const sections: LegalSection[] = [
  {
    title: 'Agreement to terms',
    paragraphs: [
      'These Terms of Use ("Terms") govern your access to and use of the AFIAP website, account center, AFIAP Learn, and related services (collectively, the "Services") operated by AFIAP.',
      'By using our Services, you agree to these Terms and our Privacy Policy. If you do not agree, you must not use the Services.',
    ],
  },
  {
    title: 'Eligibility',
    paragraphs: [
      'You must be at least 16 years old to create an account or use features that require registration. By using the Services, you represent that you meet this requirement and that the information you provide is accurate and complete.',
    ],
  },
  {
    title: 'Account registration and security',
    paragraphs: [
      'When you create an account, you are responsible for maintaining the confidentiality of your login credentials and for all activity under your account. Notify us immediately if you suspect unauthorized access.',
      'We may suspend or terminate accounts that violate these Terms, contain false information, or pose a security risk to the platform or other users.',
    ],
  },
  {
    title: 'Use of the Services',
    paragraphs: ['You agree to use AFIAP only for lawful purposes. You must not:'],
    bullets: [
      'Violate any applicable law or regulation in Azerbaijan or your jurisdiction.',
      'Attempt to gain unauthorized access to systems, accounts, or data.',
      'Upload malware, spam, or content that is harmful, abusive, or infringing.',
      'Copy, scrape, or redistribute course materials or proprietary content without permission.',
      'Impersonate another person or misrepresent your affiliation with an organization.',
      'Interfere with the proper functioning or security of the Services.',
    ],
  },
  {
    title: 'AFIAP Learn and educational content',
    paragraphs: [
      'Course materials, quizzes, and learning content on AFIAP Learn are provided for personal and educational use. You may not reproduce, sell, or commercially distribute this content without written permission from AFIAP.',
      'We strive for accuracy in educational materials but do not guarantee that content is complete or suitable for every professional certification or regulatory requirement.',
    ],
  },
  {
    title: 'Services and professional work',
    paragraphs: [
      'Information on our website about web development, robotics, AI, and other services is for general purposes. Specific projects, timelines, pricing, and deliverables are defined in separate agreements or proposals agreed with clients.',
      'Nothing on this website constitutes a binding offer until confirmed in writing by AFIAP.',
    ],
  },
  {
    title: 'Partner applications',
    paragraphs: [
      'Submitting a partner application does not create a partnership or contractual relationship. AFIAP reviews applications independently and may accept or decline them at its discretion. Information submitted must be truthful and relate to a legitimate organization.',
    ],
  },
  {
    title: 'Intellectual property',
    paragraphs: [
      'The AFIAP name, logo, website design, software, course content, and other materials are owned by AFIAP or its licensors and are protected by copyright and other intellectual property laws. You receive a limited, non-exclusive license to use the Services for their intended purpose.',
    ],
  },
  {
    title: 'Third-party links and services',
    paragraphs: [
      'Our website may link to third-party sites or use third-party tools (such as email delivery or hosting). We are not responsible for the content, policies, or practices of third parties. Your use of third-party services is at your own risk.',
    ],
  },
  {
    title: 'Disclaimer of warranties',
    paragraphs: [
      'The Services are provided "as is" and "as available" without warranties of any kind, whether express or implied, including fitness for a particular purpose or uninterrupted availability. We do not warrant that the website will be error-free or free of harmful components.',
    ],
  },
  {
    title: 'Limitation of liability',
    paragraphs: [
      'To the fullest extent permitted by law, AFIAP and its team shall not be liable for indirect, incidental, special, or consequential damages arising from your use of the Services. Our total liability for any claim related to the Services shall not exceed the amount you paid to AFIAP in the twelve months preceding the claim, or zero if no fees were paid.',
    ],
  },
  {
    title: 'Indemnification',
    paragraphs: [
      'You agree to indemnify and hold AFIAP harmless from claims, damages, and expenses arising from your misuse of the Services, violation of these Terms, or infringement of third-party rights.',
    ],
  },
  {
    title: 'Changes to the Services and Terms',
    paragraphs: [
      'We may modify, suspend, or discontinue any part of the Services at any time. We may also update these Terms by posting a revised version on this page. Material changes will be indicated by updating the effective date. Continued use after changes constitutes acceptance.',
    ],
  },
  {
    title: 'Governing law',
    paragraphs: [
      'These Terms are governed by the laws of Azerbaijan. Disputes shall be subject to the courts of Azerbaijan, unless mandatory local law requires otherwise.',
    ],
  },
  {
    title: 'Contact',
    paragraphs: [
      `For questions about these Terms, contact us at ${contactInfo.email}, call ${contactInfo.phone}, or visit us in ${contactInfo.location}.`,
    ],
  },
]

const TermsOfUse = () => {
  return (
    <>
      <section className="bg-[#0a1628]">
        <div className="mx-auto max-w-[1170px] px-5 py-14 lg:px-6 lg:py-16">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-400">Legal</p>
          <h1 className="font-display mt-3 text-4xl text-white sm:text-5xl">Terms of Use</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-blue-200">
            Rules and conditions for using the AFIAP website and services.
          </p>
          <p className="mt-3 text-sm text-blue-300">Effective date: August 31, 2026</p>
        </div>
      </section>

      <section className="bg-white px-5 py-16 lg:px-6 lg:py-20">
        <div className="mx-auto max-w-3xl">
          <div className="space-y-10">
            {sections.map((section) => (
              <article key={section.title}>
                <h2 className="text-xl font-bold text-[#0a1628]">{section.title}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 48)} className="mt-4 text-sm leading-7 text-slate-600">
                    {paragraph}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="mt-4 space-y-2">
                    {section.bullets.map((item) => (
                      <li key={item} className="flex gap-3 text-sm leading-7 text-slate-600">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-700" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>

          <div className="mt-12 rounded-xl border border-blue-100 bg-[#f4f7fc] p-6">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-700">Related</p>
            <p className="mt-2 text-sm text-slate-600">
              Please also read our{' '}
              <Link to="/privacy-policy" className="font-semibold text-blue-800 hover:underline">
                Privacy Policy
              </Link>
              . Questions?{' '}
              <Link to="/contact" className="font-semibold text-blue-800 hover:underline">
                Contact us
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  )
}

export default TermsOfUse
