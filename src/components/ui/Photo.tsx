import { img, srcSet } from '../../lib/img'

interface Props {
  name: string
  alt: string
  className?: string
  sizes?: string
  eager?: boolean
  width?: number
  height?: number
}

/** Responsive WebP image with explicit dimensions to prevent layout shift. */
export function Photo({ name, alt, className = '', sizes = '(min-width: 1024px) 50vw, 100vw', eager = false, width = 1200, height = 800 }: Props) {
  return (
    <img
      src={img(name)}
      srcSet={srcSet(name)}
      sizes={sizes}
      alt={alt}
      width={width}
      height={height}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={`block h-full w-full object-cover ${className}`}
      draggable={false}
    />
  )
}
