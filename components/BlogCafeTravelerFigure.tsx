'use client'

import { useEffect, useState } from 'react'
import { Pause, Play } from 'lucide-react'

const MEDIA_BASE = '/media/insights/cafe-traveler-front'

export default function BlogCafeTravelerFigure() {
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPlaying(!preference.matches)
    const onChange = () => setPlaying(!preference.matches)
    preference.addEventListener('change', onChange)
    return () => preference.removeEventListener('change', onChange)
  }, [])

  return (
    <figure id="cafe-traveler-demo" className="not-prose my-8 scroll-mt-28">
      <div className="overflow-hidden rounded-xl border border-white/15 bg-[#d8d6ce]">
        <img
          src={`${MEDIA_BASE}.${playing ? 'gif' : 'jpg'}`}
          alt="카페 거리에서 스마트폰을 확인하다 주변을 살피는 여행자의 정면 모습. 휴대폰 뒷면만 보이는 AI 예시 장면"
          width={768}
          height={432}
          loading="lazy"
          decoding="async"
          className="block h-auto w-full"
        />
      </div>
      <figcaption className="mt-3 text-sm leading-relaxed text-gray-400">
        <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-1">
          <span>스마트폰으로 위치를 확인하고 주변을 살피는 여행자의 모습입니다.</span>
          <button
            type="button"
            onClick={() => setPlaying(current => !current)}
            aria-label={playing ? '여행자 장면 움직임 멈추기' : '여행자 장면 움직임 재생'}
            className="inline-flex min-h-11 items-center gap-2 rounded-md px-2 text-gray-300 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
          >
            {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
            {playing ? '움직임 멈추기' : '움직임 재생'}
          </button>
        </div>
        <p className="mt-1 text-xs text-gray-500">AI로 만든 예시 장면입니다.</p>
      </figcaption>
    </figure>
  )
}
