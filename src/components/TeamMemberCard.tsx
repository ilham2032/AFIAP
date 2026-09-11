type TeamMemberCardProps = {
  name: string
  role: string
  bio?: string
  featured?: boolean
}

const getInitials = (name: string) =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

const TeamMemberCard = ({ name, role, bio, featured = false }: TeamMemberCardProps) => (
  <article
    className={`group h-full rounded-2xl border bg-white p-6 transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md ${
      featured ? 'border-blue-200 shadow-sm lg:p-8' : 'border-blue-100'
    }`}
  >
    <div
      className={`flex h-full items-start gap-4 ${
        featured ? 'flex-col items-center text-center sm:flex-row sm:items-start sm:text-left' : ''
      }`}
    >
      <div
        className={`flex shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0a1628] to-blue-700 font-bold text-white shadow-sm transition group-hover:shadow-md ${
          featured ? 'h-20 w-20 text-xl' : 'h-16 w-16 text-lg'
        }`}
      >
        {getInitials(name)}
      </div>
      <div className="min-w-0 flex-1">
        <h3 className={`font-bold text-[#0a1628] ${featured ? 'text-xl' : 'text-lg'}`}>{name}</h3>
        <p className="mt-1 text-sm font-semibold text-blue-800">{role}</p>
        {bio && (
          <p className={`mt-3 text-sm leading-6 text-slate-600 ${featured ? 'max-w-xl' : ''}`}>
            {bio}
          </p>
        )}
      </div>
    </div>
  </article>
)

export default TeamMemberCard
