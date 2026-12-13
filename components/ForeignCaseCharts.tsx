'use client'

import { useEffect, useRef, useState } from 'react'

type Phase = 'ssr' | 'armed' | 'on'

const AFTER = '#3B82F6'
const BEFORE = '#7A8494'

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [phase, setPhase] = useState<Phase>('ssr')

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || !('IntersectionObserver' in window)) {
      setPhase('on')
      return
    }
    setPhase('armed')
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPhase('on')
          io.disconnect()
        }
      },
      { threshold: 0.3 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return { ref, phase, shown: phase !== 'armed' }
}

function format(value: number, decimals = 0) {
  return value.toLocaleString('ko-KR', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
}

function CountUp({ value, decimals = 0, phase }: { value: number; decimals?: number; phase: Phase }) {
  const [display, setDisplay] = useState(value)

  useEffect(() => {
    if (phase === 'ssr') return
    if (phase === 'armed') {
      setDisplay(0)
      return
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(value)
      return
    }
    let frame = 0
    const start = performance.now()
    const duration = 1400
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      setDisplay(value * (1 - Math.pow(1 - t, 3)))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [phase, value])

  return <span className="tabular-nums">{format(display, decimals)}</span>
}

function ChartTitle({ title, note }: { title: string; note?: string }) {
  return (
    <div>
      <p className="text-sm font-bold text-white keep-all">{title}</p>
      {note ? <p className="mt-1 text-xs leading-5 text-gray-500 keep-all">{note}</p> : null}
    </div>
  )
}

type BeforeAfterProps = {
  title: string
  note?: string
  unit: string
  decimals?: number
  before: { label: string; value: number }
  after: { label: string; value: number; approx?: boolean }
}

function BeforeAfter({ title, note, unit, decimals = 0, before, after }: BeforeAfterProps) {
  const { ref, phase, shown } = useReveal<HTMLDivElement>()
  const max = Math.max(before.value, after.value)
  const rows = [
    { ...before, color: BEFORE, tone: 'text-gray-300', approx: false },
    { ...after, color: AFTER, tone: 'text-white', approx: Boolean(after.approx) },
  ]

  return (
    <div ref={ref} className="rounded-2xl border border-white/10 bg-black/40 p-5">
      <ChartTitle title={title} note={note} />
      <div className="mt-5 space-y-4">
        {rows.map((row) => (
          <div key={row.label}>
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-xs text-gray-400 keep-all">{row.label}</span>
              <span className={`text-xl font-black md:text-2xl ${row.tone}`}>
                {row.approx ? '약 ' : ''}
                <CountUp value={row.value} decimals={decimals} phase={phase} />
                <span className="ml-0.5 text-sm font-bold text-gray-400">{unit}</span>
              </span>
            </div>
            <div className="mt-2 h-3 w-full rounded-full bg-white/[0.06]">
              <div
                className="h-3 rounded-full transition-[width] duration-[1400ms] ease-out motion-reduce:transition-none"
                style={{
                  width: shown ? `${Math.max((row.value / max) * 100, 1)}%` : '0%',
                  backgroundColor: row.color,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

type ColumnsProps = {
  title: string
  note?: string
  unit: string
  decimals?: number
  max?: number
  items: { label: string; value: number }[]
}

function Columns({ title, note, unit, decimals = 0, max, items }: ColumnsProps) {
  const { ref, phase, shown } = useReveal<HTMLDivElement>()
  const top = max ?? Math.max(...items.map((item) => item.value))

  return (
    <div ref={ref} className="rounded-2xl border border-white/10 bg-black/40 p-5">
      <ChartTitle title={title} note={note} />
      <div className="mt-5 flex items-end gap-2">
        {items.map((item, index) => {
          const last = index === items.length - 1
          return (
            <div key={item.label} className="flex min-w-0 flex-1 flex-col items-center">
              <span className={`text-base font-black md:text-lg ${last ? 'text-white' : 'text-gray-300'}`}>
                <CountUp value={item.value} decimals={decimals} phase={phase} />
                <span className="ml-0.5 text-xs font-bold text-gray-400">{unit}</span>
              </span>
              <div className="mt-2 flex h-28 w-full items-end border-b border-white/15">
                <div
                  className="mx-auto w-full max-w-[72px] rounded-t transition-[height] duration-[1400ms] ease-out motion-reduce:transition-none"
                  style={{
                    height: shown ? `${Math.max((item.value / top) * 100, 1)}%` : '0%',
                    backgroundColor: last ? AFTER : BEFORE,
                    transitionDelay: `${index * 120}ms`,
                  }}
                />
              </div>
              <span className="mt-2 text-center text-xs leading-4 text-gray-400 keep-all">{item.label}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function Ring({ title, note, percent }: { title: string; note?: string; percent: number }) {
  const { ref, phase, shown } = useReveal<HTMLDivElement>()
  const radius = 42
  const circumference = 2 * Math.PI * radius

  return (
    <div ref={ref} className="flex items-center gap-5 rounded-2xl border border-white/10 bg-black/40 p-5">
      <div className="relative h-24 w-24 shrink-0">
        <svg viewBox="0 0 100 100" className="h-24 w-24 -rotate-90" role="img" aria-label={`${title} ${percent}%`}>
          <circle cx="50" cy="50" r={radius} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="9" />
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke={AFTER}
            strokeWidth="9"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference * (1 - (shown ? percent : 0) / 100)}
            className="transition-[stroke-dashoffset] duration-[1400ms] ease-out motion-reduce:transition-none"
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-xl font-black text-white">
          <CountUp value={percent} phase={phase} />
          <span className="text-sm">%</span>
        </span>
      </div>
      <ChartTitle title={title} note={note} />
    </div>
  )
}

function CountryBars({ title, note, unit, items, wideLabel = false }: { title: string; note?: string; unit: string; items: { label: string; value: number }[]; wideLabel?: boolean }) {
  const { ref, phase, shown } = useReveal<HTMLDivElement>()
  const max = Math.max(...items.map((item) => item.value))

  return (
    <div ref={ref} className="rounded-2xl border border-white/10 bg-black/40 p-5">
      <ChartTitle title={title} note={note} />
      <div className="mt-4 space-y-3">
        {items.map((item, index) => (
          <div key={item.label} className={`grid items-center gap-3 ${wideLabel ? 'grid-cols-[7.5rem_1fr_3.5rem] md:grid-cols-[12rem_1fr_3.5rem]' : 'grid-cols-[4.5rem_1fr_3.5rem]'}`}>
            <span className="text-xs text-gray-300 keep-all">{item.label}</span>
            <div className="h-2.5 rounded-full bg-white/[0.06]">
              <div
                className="h-2.5 rounded-full transition-[width] duration-[1200ms] ease-out motion-reduce:transition-none"
                style={{
                  width: shown ? `${(item.value / max) * 100}%` : '0%',
                  backgroundColor: AFTER,
                  transitionDelay: `${index * 100}ms`,
                }}
              />
            </div>
            <span className="text-right text-sm font-bold text-white">
              <CountUp value={item.value} phase={phase} />
              <span className="ml-0.5 text-xs font-normal text-gray-400">{unit}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function Stat({ title, note, value, unit, decimals = 0 }: { title: string; note?: string; value: number; unit: string; decimals?: number }) {
  const { ref, phase } = useReveal<HTMLDivElement>()

  return (
    <div ref={ref} className="rounded-2xl border border-white/10 bg-black/40 p-5">
      <p className="text-3xl font-black text-white md:text-4xl">
        <CountUp value={value} decimals={decimals} phase={phase} />
        <span className="ml-1 text-base font-bold text-gray-400">{unit}</span>
      </p>
      <div className="mt-3">
        <ChartTitle title={title} note={note} />
      </div>
    </div>
  )
}

function CaseCard({
  index,
  tag,
  name,
  period,
  scope,
  headline,
  children,
  actions,
  source,
}: {
  index: number
  tag: string
  name: string
  period: string
  scope: string
  headline: string
  children: React.ReactNode
  actions: string[]
  source: string
}) {
  return (
    <article className="rounded-3xl border border-white/10 bg-white/[0.045] p-5 md:p-8">
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="rounded-full bg-brand-blue/15 px-3 py-1 font-bold text-blue-300">사례 {index}</span>
        <span className="rounded-full border border-white/10 px-3 py-1 text-gray-300">{tag}</span>
        <span className="text-gray-500">{period}</span>
      </div>
      <h3 className="mt-4 text-2xl font-black text-white md:text-3xl keep-all">{name}</h3>
      <p className="mt-2 text-sm leading-6 text-gray-400 keep-all">{scope}</p>
      <p className="mt-4 text-base font-bold leading-7 text-white keep-all">{headline}</p>

      <div className="mt-6 grid gap-3 md:grid-cols-2">{children}</div>

      <div className="mt-6 border-t border-white/10 pt-5">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500">한 일</p>
        <ul className="mt-3 grid gap-2 text-sm leading-6 text-gray-300 md:grid-cols-3 md:gap-4">
          {actions.map((action) => (
            <li key={action} className="flex gap-2 keep-all">
              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-blue" />
              {action}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs leading-5 text-gray-500 keep-all">{source}</p>
      </div>
    </article>
  )
}

export default function ForeignCaseCharts({ only }: { only?: 1 | 2 | 3 | 4 }) {
  return (
    <div className="mt-10 space-y-5">
      <div className="flex flex-wrap items-center gap-4 text-xs text-gray-400">
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-5 rounded-full" style={{ backgroundColor: BEFORE }} />
          시작 시점
        </span>
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-5 rounded-full" style={{ backgroundColor: AFTER }} />
          운영 후
        </span>
        <span className="text-gray-500">매장 요청에 따라 상호는 공개하지 않습니다.</span>
      </div>

      <div hidden={only !== undefined && only !== 1}>
      <CaseCard
        index={1}
        tag="뷰티 · 헤어살롱"
        name="서울 관광상권 헤어살롱"
        period="2026.08.07 – 12.03 · 4개월"
        scope="Google 프로필 + 다국어 홈페이지 + Google 검색 광고"
        headline="홈페이지를 찾는 사람이 한국어 사용자에서 외국어 사용자로 바뀌었습니다."
        actions={[
          '4개 국어 시술 페이지와 왓츠앱·라인·인스타그램·위챗 문의 버튼',
          '영어 검색 광고 중심으로 전환하고 관련 없는 검색어 제외',
          '리뷰 전체 답글, 소식글 주 2회 발행',
        ]}
        source="출처: Google 애널리틱스, Google 비즈니스 프로필. 26.6%는 2026.08.20–09.04, 97%는 2026.11.04–12.03 기준. 문의 버튼은 누른 횟수이며 집계 일수는 32·28·30일입니다."
      >
        <Columns
          title="홈페이지 방문자 중 외국어 사용자 비중"
          note="운영 첫 보름에는 방문자의 73%가 한국어 사용자였습니다."
          unit="%"
          decimals={1}
          max={100}
          items={[
            { label: '운영 첫 보름', value: 26.6 },
            { label: '광고 전환 다음 달', value: 74.7 },
            { label: '4개월 차', value: 97 },
          ]}
        />
        <BeforeAfter
          title="Google 누적 리뷰"
          note="석 달 사이 변화"
          unit="건"
          before={{ label: '9월 4일', value: 323 }}
          after={{ label: '12월 4일', value: 944 }}
        />
        <Columns
          title="홈페이지 문의 버튼을 누른 횟수"
          note="4개월 차 184회 중 125회가 왓츠앱"
          unit="회"
          items={[
            { label: '2개월 차', value: 118 },
            { label: '3개월 차', value: 147 },
            { label: '4개월 차', value: 184 },
          ]}
        />
        <Ring title="최근 한 달 새 리뷰 중 외국어 리뷰" note="새 리뷰 213건 기준, 평점 5.0" percent={96} />
      </CaseCard>
      </div>

      <div hidden={only !== undefined && only !== 2}>
      <CaseCard
        index={2}
        tag="음식점 · 카페"
        name="부산 관광상권 카페"
        period="2026.08.18 – 11.12 · 3개월"
        scope="Google 프로필 + 다국어 홈페이지 + Google 광고"
        headline="Google 지도에서 매장이 보이는 횟수가 하루 73회에서 676회로 늘었습니다."
        actions={[
          '영어·일본어·중국어 광고를 나누고, 광고를 누르면 지도 프로필로 연결',
          '소식글 17건 발행',
          '칼럼 17편을 4개 국어로 발행',
        ]}
        source="출처: Google 비즈니스 프로필, Google Ads, Google 애널리틱스, 서치콘솔. 73회는 2026.07.16–08.17, 676회는 2026.09.16–11.08 기준. 지도 순위는 2026.11.10 자체 측정입니다."
      >
        <BeforeAfter
          title="Google 프로필 노출 (하루 평균)"
          note="운영 첫 달은 하루 591회"
          unit="회"
          before={{ label: '운영 전', value: 73 }}
          after={{ label: '운영 2~3개월 차', value: 676 }}
        />
        <BeforeAfter
          title="홈페이지 Google 검색 클릭 (한 달)"
          unit="회"
          before={{ label: '시작 시점', value: 28 }}
          after={{ label: '운영 후', value: 100, approx: true }}
        />
        <Ring title="홈페이지 방문 중 해외 접속" note="방문 642회 중 352회" percent={55} />
        <CountryBars
          title="해외 접속 상위 국가"
          unit="회"
          items={[
            { label: '일본', value: 97 },
            { label: '대만', value: 61 },
            { label: '미국', value: 58 },
            { label: '싱가포르', value: 49 },
          ]}
        />
        <Stat title="광고에서 나온 길찾기·전화" note="58일 동안" value={382} unit="건" />
        <Stat title="지역명 + 카페 검색에서 Google 지도 3위 안에 든 지점" note="주변 49개 측정 지점 전부" value={49} unit="곳" />
      </CaseCard>
      </div>

      <div hidden={only !== undefined && only !== 3}>
      <CaseCard
        index={3}
        tag="병원 · 안과"
        name="서울 안과"
        period="2026.09.22 – 11.18 · 2개월"
        scope="외국어 칼럼 + 시술 안내 페이지 + Google 프로필·광고"
        headline="외국어 글이 Google 검색에 한 번도 뜨지 않던 상태에서 한 주 2,937회 노출로 바뀌었습니다."
        actions={[
          '5개 언어 칼럼 40편과 안내 글 55편 발행',
          '외국어 시술 페이지에 왓츠앱·라인 문의 버튼 연결',
          '대만·홍콩·싱가포르·미국 대상 광고, 4개 국어 소식글 9편',
        ]}
        source="출처: 서치콘솔, Google 애널리틱스, Google 비즈니스 프로필. 방문과 문의 버튼은 2026.10.20–11.18 기준. 문의 버튼은 기기 기준으로 센 누른 사람 수이며 실제 상담이나 내원 수가 아닙니다."
      >
        <BeforeAfter
          title="외국어 글 Google 검색 노출 (한 주)"
          unit="회"
          before={{ label: '9월', value: 0 }}
          after={{ label: '11월 10~16일', value: 2937 }}
        />
        <BeforeAfter
          title="Google 프로필 검색 노출 (하루 평균)"
          note="1.8배"
          unit="회"
          decimals={1}
          before={{ label: '운영 전', value: 29.9 }}
          after={{ label: '운영 후', value: 53.6 }}
        />
        <Ring title="글을 눌러 들어온 방문 중 해외 접속" note="방문 148회 중 118회" percent={80} />
        <Stat title="왓츠앱·라인 문의 버튼을 누른 사람" note="30일 동안, 대부분 광고 유입" value={218} unit="명" />
        <div className="md:col-span-2">
          <CountryBars
            title="문의 버튼을 누른 사람의 상위 국가"
            unit="명"
            items={[
              { label: '대만', value: 75 },
              { label: '미국', value: 61 },
              { label: '싱가포르', value: 45 },
              { label: '홍콩', value: 15 },
            ]}
          />
        </div>
      </CaseCard>
      </div>

      <div hidden={only !== undefined && only !== 4}>
      <CaseCard
        index={4}
        tag="음식점 · 한식"
        name="북촌 한식당"
        period="2025.09 – 2026.01 · 5개월"
        scope="Google 비즈니스 프로필"
        headline="5개월 동안 Google 프로필이 56,719회 조회됐습니다."
        actions={[
          '영문·일문 비즈니스 설명 추가, 카테고리 세분화',
          '음식·매장 사진 30장 이상 등록, 격주 1회 갱신',
          '영어·일본어 리뷰 24시간 내 답변, 게시물 주 2회 발행',
        ]}
        source="출처: Google 비즈니스 프로필 인사이트. 집계 기간 2025.09.01 – 2026.01.31. 운영 전에는 검색 노출이 미미해 시작 시점 숫자는 따로 싣지 않았습니다."
      >
        <Stat title="Google 프로필 조회수" note="5개월 합계" value={56719} unit="회" />
        <Stat title="검색 노출" note="검색 결과에 프로필이 표시된 횟수" value={41930} unit="회" />
        <Stat title="비즈니스 상호작용" note="월 600~750회 수준으로 5개월간 유지" value={3562} unit="회" />
        <Ring title="전체 조회 중 Google 지도 모바일" note="도보로 이동하며 스마트폰으로 찾는 비중" percent={90} />
        <div className="md:col-span-2">
          <CountryBars
            title="매장이 노출된 검색어"
            note="가장 넓은 검색어 restaurants(약 30,000회)는 막대에서 제외했습니다."
            unit="회"
            wideLabel
            items={[
              { label: 'korean restaurant', value: 828 },
              { label: 'bukchon korean restaurant', value: 574 },
              { label: 'レストラン', value: 566 },
              { label: '한식당', value: 498 },
            ]}
          />
        </div>
      </CaseCard>
      </div>
    </div>
  )
}
