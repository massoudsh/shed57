const SPORE_COUNT = 10

/**
 * Fixed atmospheric field for the Ramaland skin: the shed photo stays as a
 * faint memory underneath a nebula, a star sheet, drifting spores and a huge
 * ringworld arc. Purely decorative and pointer-free.
 */
export function RamaAmbient() {
  return (
    <div className="ambient rama-ambient" aria-hidden="true">
      <span className="ambient__photo" />
      <span className="ambient__blob ambient__blob--a" />
      <span className="ambient__blob ambient__blob--b" />
      <span className="ambient__blob ambient__blob--c" />
      <span className="ambient__blob ambient__blob--d" />
      <span className="ambient__stars" />
      <span className="ambient__ring" />
      <span className="ambient__planet" />
      <span className="ambient__spores">
        {Array.from({ length: SPORE_COUNT }, (_, index) => (
          <span
            key={index}
            className={`ambient__spore ambient__spore--${index + 1}`}
          />
        ))}
      </span>
      <span className="ambient__grain" />
    </div>
  )
}
