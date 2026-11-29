'use client'

import { useEffect, useState } from 'react'
import { Pause, Play } from 'lucide-react'

const MEDIA_BASE = '/media/insights/coffee-install-training-guide'

export default function BlogGeoInstallationFigure() {
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPlaying(!preference.matches)
    const onChange = () => setPlaying(!preference.matches)
    preference.addEventListener('change', onChange)
    return () => preference.removeEventListener('change', onChange)
  }, [])

  return (
    <figure id="geo-install-training-demo" className="not-prose my-8 scroll-mt-28">
      <div className="overflow-hidden rounded-xl border border-white/15 bg-[#eae7e1]">
        <img
          src={`${MEDIA_BASE}.${playing ? 'gif' : 'png'}`}
          alt="가상 커피머신 업체 홈페이지에서 설치·교육 안내를 클릭해 현장 설치·초기 설정과 기본 조작·세척 안내를 확인하는 화면"
          width={960}
          height={600}
          loading="lazy"
          decoding="async"
          className="block h-auto w-full"
        />
      </div>
      <figcaption className="mt-3 text-sm leading-relaxed text-gray-400">
        <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-1">
          <span>‘설치·교육 안내’에서 맡길 수 있는 일을 확인하는 예시입니다.</span>
          <button
            type="button"
            onClick={() => setPlaying(current => !current)}
            aria-label={playing ? '설치·교육 안내 움직임 멈추기' : '설치·교육 안내 움직임 재생'}
            className="inline-flex min-h-11 items-center gap-2 rounded-md px-2 text-gray-300 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
          >
            {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
            {playing ? '움직임 멈추기' : '움직임 재생'}
          </button>
        </div>
        <p className="mt-1 text-xs text-gray-500">설명을 위해 만든 가상 업체 화면입니다.</p>
      </figcaption>
    </figure>
  )
}
