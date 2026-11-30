'use client'

import { useEffect, useRef, useState } from 'react'
import type { SiteLanguage } from '@/lib/site-languages'

const copy = {
  ko: {
    query: '강남 기미 피부과',
    caption: '모바일 Google 지도에서 검색어를 입력하고 주변 결과를 살펴보는 예시입니다.',
    video: '60fps 영상 보기',
    gif: 'GIF 보기',
    pause: '움직임 멈추기',
    resume: '움직임 재생',
  },
  en: {
    query: 'melasma dermatologist Gangnam',
    caption: 'An example of entering a search term and looking through nearby results on Google Maps on mobile.',
    video: 'View 60 fps video',
    gif: 'View GIF',
    pause: 'Pause animation',
    resume: 'Play animation',
  },
  ja: {
    query: '江南 肝斑 皮膚科',
    caption: 'スマートフォンのGoogleマップで検索語句を入力し、周辺の検索結果を確認する例です。',
    video: '60fpsの動画を見る',
    gif: 'GIFを見る',
    pause: '動きを止める',
    resume: 'アニメーションを再生',
  },
  zh: {
    query: '江南 黄褐斑 皮肤科',
    caption: '这是在手机上的 Google 地图输入关键词并浏览附近搜索结果的示例。',
    video: '查看 60 fps 视频',
    gif: '查看 GIF',
    pause: '暂停动图',
    resume: '播放动图',
  },
}

export default function BlogMapsKeywordFigure({ language }: { language: SiteLanguage }) {
  const labels = copy[language]
  const base = `/media/insights/gangnam-melasma-maps-${language}`
  const gif = `${base}.gif`
  const poster = `${base}-poster.jpg`
  const video = useRef<HTMLVideoElement>(null)
  const [showVideo, setShowVideo] = useState(false)
  const [playing, setPlaying] = useState(true)

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setPlaying(!preference.matches)
    sync()
    preference.addEventListener('change', sync)
    return () => preference.removeEventListener('change', sync)
  }, [])

  return (
    <figure id="maps-keyword-demo" className="not-prose my-8 scroll-mt-28" data-language={language}>
      <div className="mx-auto max-w-[300px] overflow-hidden rounded-xl border border-white/15 bg-neutral-900">
        <video
          ref={video}
          src={`${base}-60fps.mp4`}
          poster={poster}
          width={780}
          height={1688}
          controls
          loop
          muted
          playsInline
          preload="none"
          aria-label={labels.query}
          hidden={!showVideo}
          className={`aspect-[780/1688] h-auto w-full object-contain ${showVideo ? 'block' : 'hidden'}`}
        />
        {!showVideo && (
          <img
            src={playing ? gif : poster}
            alt={labels.query}
            width={360}
            height={780}
            loading="lazy"
            decoding="async"
            className="block aspect-[780/1688] h-auto w-full object-contain"
          />
        )}
      </div>
      <figcaption className="mx-auto mt-3 max-w-[360px] text-center text-sm leading-relaxed text-gray-400">
        <p>{labels.caption}</p>
        <button
          type="button"
          hidden={showVideo}
          data-maps-pause
          data-pause-label={labels.pause}
          data-resume-label={labels.resume}
          onClick={() => setPlaying(current => !current)}
          className={`mt-1 min-h-11 items-center rounded-md px-3 text-gray-300 underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue ${showVideo ? 'hidden' : 'inline-flex'}`}
        >
          {playing ? labels.pause : labels.resume}
        </button>
        <button
          type="button"
          data-gif-src={gif}
          data-gif-label={labels.gif}
          data-video-label={labels.video}
          onClick={() => {
            video.current?.pause()
            setShowVideo(current => !current)
          }}
          className="mt-1 inline-flex min-h-11 items-center rounded-md px-3 text-white underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
        >
          {showVideo ? labels.gif : labels.video}
        </button>
      </figcaption>
    </figure>
  )
}
