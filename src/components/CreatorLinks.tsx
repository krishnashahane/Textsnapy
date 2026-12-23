import { creator } from '@/lib/site'

/** The creator's public profiles. rel="me" marks them as belonging to the person who runs the site. */
export default function CreatorLinks() {
  return (
    <ul className="creator-links">
      {creator.links.map((l) => (
        <li key={l.href}>
          <a href={l.href} target="_blank" rel="me noopener noreferrer" aria-label={`${creator.name} on ${l.label} (opens in a new tab)`}>
            {l.label}
          </a>
        </li>
      ))}
    </ul>
  )
}
