import { Link } from 'react-router'

const guidelines = [
  {
    title: 'Treat everyone with respect',
    description: 'Communicate thoughtfully and help keep AFIAP welcoming and inclusive.',
  },
  {
    title: 'Participate responsibly',
    description: 'Be reliable, contribute to activities you join, and let the team know when plans change.',
  },
  {
    title: 'Collaborate honestly',
    description: 'Share accurate information, give credit for others’ work, and approach teamwork with integrity.',
  },
  {
    title: 'Protect private information',
    description: 'Respect the privacy of members and do not share internal or personal information without permission.',
  },
]

const requirements = [
  {
    number: '01',
    title: 'Name and surname',
    description: 'Your full name as it appears on your identification document.',
  },
  {
    number: '02',
    title: 'Age',
    description: 'Your current age.',
  },
  {
    number: '03',
    title: 'Identification',
    description: 'Be prepared to verify your identity if requested through an approved, secure process.',
  },
  {
    number: '04',
    title: 'A short text about yourself',
    description: 'Introduce yourself, your interests or experience, and why you would like to join AFIAP.',
  },
]

const Join = () => (
  <>
    <section className="relative isolate overflow-hidden bg-[#08172d]">
      <div
        aria-hidden="true"
        className="absolute -right-32 -top-40 h-80 w-80 rounded-full bg-blue-600/15 blur-3xl"
      />
      <div className="relative mx-auto max-w-[1170px] px-5 py-12 sm:py-16 lg:px-6 lg:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-300">
          Become part of our community
        </p>
        <h1 className="font-display mt-3 text-3xl leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
          Join AFIAP
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-blue-100/85 sm:text-base">
          AFIAP brings people together around technology, learning, and meaningful collaboration.
          Read our community guidelines and prepare the information below before getting in touch.
        </p>
      </div>
    </section>

    <section className="bg-[#f7f9fc] px-5 py-10 sm:py-14 lg:px-6 lg:py-16">
      <div className="mx-auto grid max-w-[1170px] gap-6 lg:grid-cols-2 lg:gap-8">
        <article className="min-w-0 rounded-2xl border border-blue-100 bg-white p-5 shadow-sm sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-blue-700">
            Our community
          </p>
          <h2 className="mt-2 text-xl font-bold text-[#0a1628] sm:text-2xl">
            AFIAP guidelines
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            We ask everyone who takes part in AFIAP activities to follow these shared expectations:
          </p>
          <ul className="mt-6 space-y-5">
            {guidelines.map((guideline, index) => (
              <li key={guideline.title} className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-bold text-blue-800">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-[#0a1628]">{guideline.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{guideline.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </article>

        <article className="min-w-0 rounded-2xl border border-blue-100 bg-white p-5 shadow-sm sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-blue-700">
            Before you get in touch
          </p>
          <h2 className="mt-2 text-xl font-bold text-[#0a1628] sm:text-2xl">
            What to prepare
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Please prepare the following details for your introduction to the AFIAP team:
          </p>
          <ol className="mt-6 divide-y divide-slate-200">
            {requirements.map((requirement) => (
              <li key={requirement.number} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                <span className="pt-0.5 text-xs font-bold tracking-wide text-blue-700">
                  {requirement.number}
                </span>
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-[#0a1628]">{requirement.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{requirement.description}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 rounded-xl border border-blue-100 bg-[#f4f7fc] p-4 text-sm leading-6 text-slate-700">
            <strong className="text-[#0a1628]">Your privacy matters.</strong> Do not send a photo or
            number from your ID through a public form or ordinary email. AFIAP will explain an
            appropriate secure verification process if one is needed.
          </p>
        </article>
      </div>

      <div className="mx-auto mt-8 max-w-[1170px] rounded-2xl bg-[#0d2340] px-5 py-7 text-center sm:px-8 sm:py-9">
        <h2 className="text-xl font-bold text-white sm:text-2xl">Ready to learn more?</h2>
        <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-blue-100/80">
          Contact our team with your questions about joining AFIAP.
        </p>
        <Link
          to="/contact"
          className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-bold text-blue-900 transition hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          Contact AFIAP
        </Link>
      </div>
    </section>
  </>
)

export default Join
