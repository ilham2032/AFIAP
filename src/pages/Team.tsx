import { Link } from 'react-router'
import TeamMemberCard from '../components/TeamMemberCard'
import { teamGroups, teamStats } from '../data/site'

const Team = () => {
  return (
    <>
      <section className="bg-[#0a1628]">
        <div className="mx-auto max-w-[1170px] px-5 py-14 lg:px-6 lg:py-16">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-400">People</p>
          <h1 className="font-display mt-3 text-4xl text-white sm:text-5xl">Our team</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-blue-200">
            Meet the people behind AFIAP — leaders, engineers, communicators, and creators building
            technology and education across Azerbaijan.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <div className="rounded-xl border border-blue-800/60 bg-blue-900/30 px-5 py-3">
              <p className="text-2xl font-bold text-white">{teamStats.teams}</p>
              <p className="text-xs font-semibold text-blue-300">Teams</p>
            </div>
            <div className="rounded-xl border border-blue-800/60 bg-blue-900/30 px-5 py-3">
              <p className="text-2xl font-bold text-white">{teamStats.members}</p>
              <p className="text-xs font-semibold text-blue-300">Members</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sticky top-[72px] z-30 border-b border-blue-100 bg-white/95 backdrop-blur sm:top-[84px]">
        <div className="mx-auto max-w-[1170px] overflow-x-auto px-5 lg:px-6">
          <nav className="flex gap-2 py-4" aria-label="Team sections">
            {teamGroups.map((group) => (
              <a
                key={group.id}
                href={`#${group.id}`}
                className="shrink-0 rounded-full border border-blue-100 bg-[#f4f7fc] px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-800"
              >
                {group.title}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {teamGroups.map((group, index) => {
        const isHeadTeam = group.id === 'head-team'
        const isAlt = index % 2 === 1

        return (
          <section
            key={group.id}
            id={group.id}
            className={`scroll-mt-36 px-5 py-16 lg:px-6 lg:py-20 ${isAlt ? 'bg-[#f4f7fc]' : 'bg-white'}`}
          >
            <div className="mx-auto max-w-[1170px]">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-2xl">
                  <p className="text-xs font-bold uppercase tracking-widest text-blue-700">
                    Department
                  </p>
                  <h2 className="mt-3 text-3xl font-bold text-[#0a1628] sm:text-4xl">
                    {group.title}
                  </h2>
                  <p className="mt-4 text-base leading-7 text-slate-600">{group.description}</p>
                </div>
                <p className="text-sm font-semibold text-slate-500">
                  {group.members.length} members
                </p>
              </div>

              <div
                className={`mt-10 grid gap-5 ${
                  isHeadTeam
                    ? 'lg:grid-cols-3'
                    : group.members.length >= 4
                      ? 'sm:grid-cols-2 lg:grid-cols-4'
                      : 'sm:grid-cols-2 lg:grid-cols-3'
                }`}
              >
                {group.members.map((member) => (
                  <TeamMemberCard
                    key={`${group.id}-${member.name}`}
                    name={member.name}
                    role={member.role}
                    bio={member.bio}
                    featured={isHeadTeam}
                  />
                ))}
              </div>
            </div>
          </section>
        )
      })}

      <section className="bg-[#0a1628] px-5 py-16 lg:px-6 lg:py-20">
        <div className="mx-auto max-w-[1170px] text-center">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">Want to join AFIAP?</h2>
          <p className="mx-auto mt-4 max-w-lg text-blue-200">
            We welcome talented people across robotics, IT, PR, HR, and media.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to="/contact" className="btn-primary !bg-white !text-blue-900 hover:!bg-blue-50">
              Contact us
            </Link>
            <Link to="/about" className="btn-outline-light">
              About AFIAP
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default Team
