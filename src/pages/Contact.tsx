import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router'
import { contactInfo } from '../data/site'
import { useLanguage } from '../hooks/useLanguage'

const inputClass =
  'mt-1.5 w-full rounded-xl border border-blue-100 bg-white px-4 py-2.5 text-slate-800 outline-none transition focus:border-blue-800 focus:ring-2 focus:ring-blue-800/10'

const contactItems = [
  {
    label: 'Email',
    value: contactInfo.email,
    href: `mailto:${contactInfo.email}`,
  },
  {
    label: 'Phone',
    value: contactInfo.phone,
    href: `tel:${contactInfo.phone.replace(/\s/g, '')}`,
  },
  {
    label: 'Location',
    value: contactInfo.location,
  },
  {
    label: 'Working hours',
    value: contactInfo.hours,
  },
]

const contactPeople = [
  {
    name: 'Ilham Shabanzade',
    position: 'CEO and Founder',
    email: 'ilham@afiap.az',
    accepting: ['Wednesday', 'Friday'],
  },
  {
    name: 'Banu Isgenderli',
    position: 'Co-Founder',
    email:'banu@afiap.az',
    accepting:['Monday', 'Thursday'],
  },
  {
    name: 'Omar Sultanli',
    position: 'CTO',
    email:'omar@afiap.az',
    accepting:['Monday', 'Thursday'],
  },
]

const Contact = () => {
  const [submitted, setSubmitted] = useState(false)
  const { t } = useLanguage()

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#08172d]">
        <div aria-hidden="true" className="absolute -right-32 -top-40 h-80 w-80 rounded-full bg-blue-600/15 blur-3xl" />
        <div className="relative mx-auto max-w-[1170px] px-5 py-10 sm:py-12 lg:px-6 lg:py-14">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-300">
              {t('Get in touch')}
            </p>
            <h1 className="font-display mt-2 text-3xl leading-tight tracking-tight text-white sm:text-4xl">
              {t('Contact AFIAP')}
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100/80 sm:text-base">
              {t('Have a question or project in mind? Send us a message and we’ll respond within one business day.')}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#f7f9fc] px-5 py-12 sm:py-16 lg:px-6 lg:py-20">
        <div className="mx-auto grid max-w-[1170px] gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-start lg:gap-10">
          <aside className="min-w-0 space-y-6">
            <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm sm:p-7">
              <h2 className="text-xl font-bold text-[#0a1628]">{t('Contact information')}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">{t(contactInfo.responseTime)}</p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {contactItems.map((item) => (
                  <div
                    key={item.label}
                    className="min-w-0 rounded-xl bg-[#f4f7fc] px-4 py-4 transition-colors hover:bg-blue-50/80 sm:px-5"
                  >
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-blue-700">{t(item.label)}</p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="mt-1.5 block break-words text-sm font-semibold leading-6 text-[#0a1628] hover:text-blue-800"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="mt-1.5 break-words text-sm font-semibold leading-6 text-[#0a1628]">{item.label === 'Location' || item.label === 'Working hours' ? t(item.value) : item.value}</p>
                    )}
                  </div>
                ))}
              </div>
              <div className="mt-5 rounded-xl border border-blue-100 px-4 py-4 sm:px-5">
                <p className="text-sm leading-6 text-slate-600">
                  {t('Prefer reading first?')}{' '}
                  <Link to="/faq" className="font-semibold text-blue-800 hover:underline">
                    {t('Visit our FAQ')}
                  </Link>
                </p>
              </div>
            </div>
          </aside>

          <div className="min-w-0">
            {submitted ? (
              <div className="rounded-2xl border border-blue-100 bg-white p-6 text-center shadow-sm sm:p-10">
                <p className="text-xs font-bold uppercase tracking-widest text-blue-700">{t('Message sent')}</p>
                <h2 className="mt-3 text-xl font-bold text-[#0a1628] sm:text-2xl">{t('Thank you for reaching out')}</h2>
                <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-600">
                  {t('We have received your message and will respond as soon as possible.')}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="btn-primary mt-8 w-full sm:w-auto"
                >
                  {t('Send another message')}
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm sm:p-8 lg:p-10"
              >
                <h2 className="text-xl font-bold text-[#0a1628] sm:text-2xl">{t('Send us a message')}</h2>
                <p className="mt-2 text-sm text-slate-600">
                  {t('Fill in the form below and we will get back to you shortly.')}
                </p>

                <div className="mt-7 grid min-w-0 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-slate-700">
                      {t('Full name')}
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      className={inputClass}
                      placeholder={t('Your name')}
                      autoComplete="name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-slate-700">
                      {t('Email')}
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      className={inputClass}
                      placeholder={t('you@company.com')}
                      autoComplete="email"
                    />
                  </div>
                </div>

                <div className="mt-5">
                  <label htmlFor="subject" className="block text-sm font-semibold text-slate-700">
                    {t('Subject')}
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    required
                    className={inputClass}
                    placeholder={t('How can we help?')}
                  />
                </div>

                <div className="mt-5">
                  <label htmlFor="message" className="block text-sm font-semibold text-slate-700">
                    {t('Message')}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    required
                    className={`${inputClass} min-h-36 resize-y`}
                    placeholder={t('Tell us about your project or question...')}
                  />
                </div>

                <button type="submit" className="btn-primary mt-7 w-full sm:w-auto">
                  {t('Send message')}
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mx-auto mt-16 max-w-[1170px] border-t border-slate-200 pt-12 lg:mt-20">
          <h2 className="text-2xl font-bold text-[#0a1628]">{t('Contact our team')}</h2>
          <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-left">
                <thead className="bg-[#f4f7fc]">
                  <tr className="text-xs font-bold uppercase tracking-wider text-slate-600">
                    <th scope="col" className="px-6 py-4">{t('Name')}</th>
                    <th scope="col" className="px-6 py-4">{t('Position')}</th>
                    <th scope="col" className="px-6 py-4">{t('Email')}</th>
                    <th scope="col" className="px-6 py-4">{t('Accepting')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {contactPeople.map((person) => (
                    <tr key={person.email} className="text-sm text-slate-700">
                      <th scope="row" className="whitespace-nowrap px-6 py-5 font-bold text-[#0a1628]">
                        {person.name}
                      </th>
                      <td className="whitespace-nowrap px-6 py-5">{t(person.position)}</td>
                      <td className="px-6 py-5">
                        <a
                          href={`mailto:${person.email}`}
                          className="whitespace-nowrap font-semibold text-blue-800 hover:underline"
                        >
                          {person.email}
                        </a>
                      </td>
                      <td className="whitespace-nowrap px-6 py-5 font-medium text-[#0a1628]">
                        {person.accepting.map((day) => t(day)).join(` ${t('and')} `)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Contact
