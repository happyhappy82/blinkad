const CAPTION = '방문 전에 확인하는 영어 메뉴판'
const MEDIA_BASE = '/media/insights/english-menu-preview-ko'

export default function BlogEnglishMenuFigure() {
  return (
    <figure id="english-menu-demo" className="not-prose my-8 scroll-mt-28">
      <picture className="mx-auto block max-w-[300px] overflow-hidden rounded-xl border border-white/15 bg-neutral-900">
        <source media="(prefers-reduced-motion: reduce)" srcSet={`${MEDIA_BASE}-poster.jpg`} />
        <img
          src={`${MEDIA_BASE}.gif`}
          alt={CAPTION}
          width={390}
          height={844}
          loading="lazy"
          decoding="async"
          className="block aspect-[390/844] h-auto w-full object-contain"
        />
      </picture>
      <figcaption className="mx-auto mt-3 max-w-[360px] text-center text-sm leading-relaxed text-gray-400">
        {CAPTION}
      </figcaption>
    </figure>
  )
}
