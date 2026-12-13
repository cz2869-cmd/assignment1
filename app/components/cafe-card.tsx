import { cafeCopy, displayName } from '@/lib/cafe-copy'
import type { Cafe } from '@/lib/types'
import CafePhoto from './cafe-photo'
import { PlantPot } from './plant-pot'
import VisitButton from './visit-button'

type CafeCardProps = {
  cafe: Cafe
  featured?: boolean
  commentCount?: number
  communityRating?: number | null
  visitCount?: number
  userVisitCount?: number
  signedIn?: boolean
  lastVisitedAt?: string | null
}

export default function CafeCard({
  cafe,
  featured = false,
  commentCount = 0,
  communityRating,
  visitCount = 0,
  userVisitCount = 0,
  signedIn = false,
  lastVisitedAt = null,
}: CafeCardProps) {
  const copy = cafeCopy(cafe.name, cafe)
  const stars = communityRating ?? Number(cafe.rating ?? 0)

  return (
    <article className={`cafeCard${featured ? ' cafeCardFeatured' : ''}`}>
      {featured ? (
        <p className="featuredPickLabel">Today&apos;s top pick</p>
      ) : null}
      <CafePhoto
        name={displayName(cafe.name)}
        address={copy.address}
        image={copy.image}
        peek
      />
      <a className="cafeCardLink" href={`/cafes/${cafe.id}`}>
        <div className="cafeCardBody">
          <div className="cafeCardTop">
            <div>
              <p className="cafeVibe">{copy.vibe}</p>
              <h2>{displayName(cafe.name)}</h2>
              <p className="cafeAddress">{copy.address}</p>
            </div>
            <p className="rating">★ {stars.toFixed(1)}</p>
          </div>
          <p className="cafeDescription">{copy.description}</p>
          <div className="cafeMeta">
            <span>{commentCount} notes</span>
            <span>
              {visitCount} visit{visitCount === 1 ? '' : 's'}
            </span>
            <span className="cafeCta">Open table →</span>
          </div>
        </div>
      </a>
      <div className="cafeGarden">
        <PlantPot cafeName={cafe.name} visits={userVisitCount} />
        <VisitButton
          cafeId={cafe.id}
          signedIn={signedIn}
          lastVisitedAt={lastVisitedAt}
        />
      </div>
    </article>
  )
}
