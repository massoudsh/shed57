import type { ArchitectureImage } from '@/lib/architecture-types'

interface ArchitectureGalleryProps {
  title?: string
  images: ArchitectureImage[]
}

export function ArchitectureGallery({ title, images }: ArchitectureGalleryProps) {
  if (images.length === 0) return null

  return (
    <section className="architecture-gallery" aria-label={title ?? 'قاب‌ها'}>
      {title ? <h2 className="architecture-gallery__heading">{title}</h2> : null}

      <div className="architecture-gallery__grid">
        {images.map((image, index) => (
          <figure key={`${image.src}-${index}`} className="architecture-gallery__item">
            <div className="architecture-gallery__media">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={image.src} alt={image.caption ?? image.title} loading="lazy" />
            </div>

            <figcaption className="architecture-gallery__body">
              <h3 className="architecture-gallery__title">{image.title}</h3>
              {image.meta ? <p className="architecture-gallery__meta">{image.meta}</p> : null}
              {image.caption ? (
                <p className="architecture-gallery__caption">{image.caption}</p>
              ) : null}
              {image.credit ? (
                <p className="architecture-gallery__credit">
                  {image.creditUrl ? (
                    <a href={image.creditUrl} target="_blank" rel="noreferrer noopener">
                      {image.credit}
                    </a>
                  ) : (
                    image.credit
                  )}
                </p>
              ) : null}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
