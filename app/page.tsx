import CafeCard from '@/app/components/cafe-card'
import SiteHeader from '@/app/components/site-header'
import VibeFinder from '@/app/components/vibe-finder'
import { cafeCopy } from '@/lib/cafe-copy'
import { friendlyDataError } from '@/lib/errors'
import { createClient } from '@/lib/server'
import type { Cafe } from '@/lib/types'

export const dynamic = 'force-dynamic'

export default async function Home() {
  const supabase = await createClient()
  const { data: cafes, error } = await supabase.from('cafe').select('*')

  if (error) {
    return (
      <main className="page">
        <div className="container">
          <SiteHeader />
          <h1>Morningside Nook</h1>
          <p className="banner">{friendlyDataError(error.message)}</p>
        </div>
      </main>
    )
  }

  const {
    data: { user },
  } = await supabase.auth.getUser()

  const list = (cafes ?? []) as Cafe[]
  const day = Math.floor(Date.now() / 86_400_000)
  const featured = list.length > 0 ? list[day % list.length] : null
  const rest = list.filter((cafe) => cafe.id !== featured?.id)

  const { data: comments } = await supabase.from('comments').select('cafe_id')
  const { data: ratings } = await supabase
    .from('cafe_ratings')
    .select('cafe_id, stars')
  const { data: visits } = await supabase
    .from('cafe_visits')
    .select('cafe_id, user_id, visited_at')

  const commentCounts = countBy(comments ?? [])
  const ratingAverages = averageBy(ratings ?? [])
  const visitSummary = summarizeVisits(visits ?? [], user?.id ?? null)

  return (
    <main className="page">
      <div className="container">
        <SiteHeader />

        <section className="hero">
          <p className="eyebrow">A daily table for Columbia students</p>
          <h1>Morningside Nook</h1>
          <p className="subtitle">
            Cozy campus cafes, and a little help when you can&apos;t decide
            where to sit. Come back tomorrow for a new top pick.
          </p>
        </section>

        <div className="homeSpotlight">
          <VibeFinder
            cafes={list.map((cafe) => {
              const copy = cafeCopy(cafe.name, cafe)
              return {
                id: cafe.id,
                name: cafe.name,
                address: copy.address,
                image: copy.image,
              }
            })}
          />

          {featured ? (
            <section className="featuredBlock">
              <CafeCard
                cafe={featured}
                featured
                commentCount={commentCounts.get(featured.id) ?? 0}
                communityRating={
                  ratingAverages.get(featured.id) ?? Number(featured.rating ?? 0)
                }
                visitCount={visitSummary.counts.get(featured.id) ?? 0}
                userVisitCount={visitSummary.userCounts.get(featured.id) ?? 0}
                signedIn={Boolean(user)}
                lastVisitedAt={visitSummary.lastByUser.get(featured.id) ?? null}
              />
            </section>
          ) : null}
        </div>

        <div className="cafeList">
          {rest.map((cafe) => (
            <CafeCard
              key={cafe.id}
              cafe={cafe}
              commentCount={commentCounts.get(cafe.id) ?? 0}
              communityRating={
                ratingAverages.get(cafe.id) ?? Number(cafe.rating ?? 0)
              }
              visitCount={visitSummary.counts.get(cafe.id) ?? 0}
              userVisitCount={visitSummary.userCounts.get(cafe.id) ?? 0}
              signedIn={Boolean(user)}
              lastVisitedAt={visitSummary.lastByUser.get(cafe.id) ?? null}
            />
          ))}
        </div>
      </div>
    </main>
  )
}

function summarizeVisits(
  rows: { cafe_id: number; user_id: string; visited_at: string }[],
  userId: string | null
) {
  const counts = new Map<number, number>()
  const userCounts = new Map<number, number>()
  const lastByUser = new Map<number, string>()

  for (const row of rows) {
    counts.set(row.cafe_id, (counts.get(row.cafe_id) ?? 0) + 1)
    if (userId && row.user_id === userId) {
      userCounts.set(row.cafe_id, (userCounts.get(row.cafe_id) ?? 0) + 1)
      const previous = lastByUser.get(row.cafe_id)
      if (!previous || row.visited_at > previous) {
        lastByUser.set(row.cafe_id, row.visited_at)
      }
    }
  }

  return { counts, userCounts, lastByUser }
}

function countBy(rows: { cafe_id: number }[]) {
  const map = new Map<number, number>()
  for (const row of rows) {
    map.set(row.cafe_id, (map.get(row.cafe_id) ?? 0) + 1)
  }
  return map
}

function averageBy(rows: { cafe_id: number; stars: number }[]) {
  const sums = new Map<number, { total: number; count: number }>()
  for (const row of rows) {
    const current = sums.get(row.cafe_id) ?? { total: 0, count: 0 }
    current.total += row.stars
    current.count += 1
    sums.set(row.cafe_id, current)
  }

  const averages = new Map<number, number>()
  for (const [id, value] of sums) {
    averages.set(id, value.total / value.count)
  }
  return averages
}
