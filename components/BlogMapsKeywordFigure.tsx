import type { SiteLanguage } from '@/lib/site-languages'

const queries: Record<SiteLanguage, string> = {
  ko: '강남 기미 피부과',
  en: 'melasma dermatologist Gangnam',
  ja: '江南 肝斑 皮膚科',
  zh: '江南 黄褐斑 皮肤科',
}

export default function BlogMapsKeywordFigure({ language }: { language: SiteLanguage }) {
  const query = queries[language]
  const base = `/media/insights/gangnam-melasma-maps-${language}`

  return (
    <figure id="maps-keyword-demo" className="not-prose my-8 scroll-mt-28" data-language={language}>
      <picture className="mx-auto block max-w-[300px] overflow-hidden rounded-xl border border-white/15 bg-neutral-900">
        <source media="(prefers-reduced-motion: reduce)" srcSet={`${base}-poster.jpg`} />
        <img
          src={`${base}.gif`}
          alt={query}
          width={360}
          height={780}
          loading="lazy"
          decoding="async"
          className="block aspect-[780/1688] h-auto w-full object-contain"
        />
      </picture>
      <figcaption className="mx-auto mt-3 max-w-[360px] text-center text-sm leading-relaxed text-gray-400">
        {query}
      </figcaption>
    </figure>
  )
}
