import Image from 'next/image'

/** A real screenshot or frame from the editor, with a factual caption. Loads only when scrolled near. */
export default function Shot({
  src,
  w,
  h,
  alt,
  children,
  wide,
}: {
  src: string
  w: number
  h: number
  alt: string
  children: string
  wide?: boolean
}) {
  return (
    <figure className={wide ? 'shot shot--wide' : 'shot'}>
      <Image src={`/images/guides/${src}.webp`} width={w} height={h} alt={alt} unoptimized />
      <figcaption>{children}</figcaption>
    </figure>
  )
}
