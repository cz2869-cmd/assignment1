import GardenRow from '@/app/components/garden-row'
import SiteHeader from '@/app/components/site-header'
import { displayName } from '@/lib/cafe-copy'
import { createClient } from '@/lib/server'
import type { Cafe } from '@/lib/types'

export const dynamic = 'force-dynamic'

export default async function GardenPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  const { data: cafes } = await supabase.from('cafe').select('*')
  const list = (cafes ?? []) as Cafe[]

  const counts = new Map<number, number>()
  if (user) {
    const { data: visits } = await supabase
      .from('cafe_visits')
      .select('cafe_id')
      .eq('user_id', user.id)

    for (const row of visits ?? []) {
      counts.set(row.cafe_id, (counts.get(row.cafe_id) ?? 0) + 1)
    }
  }

  const plants = list
    .map((cafe) => ({
      cafeId: cafe.id,
      cafeName: cafe.name,
      label: displayName(cafe.name),
      visits: counts.get(cafe.id) ?? 0,
    }))
    .sort((a, b) => b.visits - a.visits || a.label.localeCompare(b.label))

  return (
    <main className="page gardenPage">
      <div className="container">
        <SiteHeader />
        <a className="textLink" href="/">
          ← All cafes
        </a>

        <section className="hero gardenHero">
          <p className="eyebrow">Your visits</p>
          <h1>Cafe garden</h1>
          <p className="subtitle">
            Every cafe has its own species. Each time you log a visit, your plant
            grows one stage, up to a full bloom at five visits. Hover a plant to
            see which cafe it belongs to.
          </p>
        </section>

        {!user ? (
          <p className="banner">
            Sign in with Google to grow these plants when you log cafe visits.
          </p>
        ) : null}

        <GardenRow plants={plants} />
      </div>
    </main>
  )
}