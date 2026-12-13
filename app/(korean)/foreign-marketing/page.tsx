import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Globe2,
  Languages,
  MapPinned,
  MessageSquareText,
  Search,
  ShieldCheck,
  Sparkles,
  Store,
} from 'lucide-react'
import Navbar from '@/components/Navbar'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import ForeignCaseCharts from '@/components/ForeignCaseCharts'

const SITE_URL = 'https://www.blinkad.kr'
import { languageAlternates } from '@/lib/site-languages'
const PAGE_URL = `${SITE_URL}/foreign-marketing`
const LAST_MODIFIED = '2026-12-13'
const LAST_MODIFIED_LABEL = '2026년 12월 13일'

export const metadata: Metadata = {
  title: '외국인마케팅 대행사 | 구글맵·리뷰·다국어 콘텐츠 외국인 고객 유입 - BlinkAd',
  description:
    '블링크애드는 Google 비즈니스 프로필, 구글맵 리뷰, 다국어 콘텐츠, 웹사이트·블로그를 연결해 외국인 고객 유입을 설계하는 외국인마케팅 대행사입니다. 식당, 카페, 병원, 뷰티, 로컬 브랜드의 검색 노출과 문의 전환을 진단합니다.',
  alternates: {
    languages: languageAlternates('/foreign-marketing'),
    canonical: PAGE_URL,
  },
  openGraph: {
    title: '외국인마케팅 대행사 | BlinkAd',
    description:
      '구글맵, 리뷰, 다국어 콘텐츠, 웹사이트·블로그를 연결해 외국인 고객이 검색하고 비교하고 문의하는 흐름을 설계합니다.',
    url: PAGE_URL,
    siteName: 'BlinkAd',
    locale: 'ko_KR',
    type: 'website',
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 734,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '외국인마케팅 대행사 | BlinkAd',
    description:
      '구글맵, 리뷰, 다국어 콘텐츠, 웹사이트·블로그를 연결해 외국인 고객 유입과 문의 전환을 설계합니다.',
    images: [`${SITE_URL}/og-image.png`],
  },
}

const industries = [
  '식당·카페',
  '피부과·병원',
  '미용실·뷰티샵',
  '숙박·체험',
  '관광상권 매장',
  '로컬 브랜드',
]

const problems = [
  {
    icon: MapPinned,
    title: 'Google Maps에서 비교되지 않음',
    description: '외국인 고객은 방문 전 Google 검색과 Google Maps에서 위치, 사진, 리뷰, 영업시간을 먼저 확인합니다.',
  },
  {
    icon: Languages,
    title: '외국어 정보가 부족함',
    description: '메뉴, 서비스, 예약, 결제 안내가 한국어 중심이면 검색 후에도 실제 방문이나 문의로 이어지기 어렵습니다.',
  },
  {
    icon: MessageSquareText,
    title: '리뷰와 답변이 전환을 막음',
    description: '리뷰 언어, 답변 톤, 최근 운영 흔적이 부족하면 같은 상권의 경쟁 매장으로 쉽게 넘어갑니다.',
  },
]

const processSteps = [
  {
    title: '현재 노출 진단',
    description: '브랜드명, 업종 키워드, 지역 키워드로 Google 검색·지도 노출 상태와 경쟁 업체를 확인합니다.',
  },
  {
    title: '프로필 기본 정보 정비',
    description: '카테고리, 소개문, 사진, 영업정보, 서비스·메뉴 정보를 외국인 고객 기준으로 정리합니다.',
  },
  {
    title: '리뷰·게시물 운영',
    description: '리뷰 응대 기준과 Google 게시물 운영으로 방문 전 신뢰를 쌓고 최신 운영 신호를 남깁니다.',
  },
  {
    title: '웹사이트·블로그 확장',
    description: '프로필에서 설명되지 않는 가격, 예약, FAQ, 업종별 질문을 공식 콘텐츠로 연결합니다.',
  },
  {
    title: 'AI 검색 대응',
    description: '브랜드 설명과 질문형 답변을 일관되게 쌓아 Google AI 검색과 답변형 검색 환경에 대비합니다.',
  },
]

const diagnosisItems = [
  'Google 비즈니스 프로필 완성도',
  '외국어 리뷰와 리뷰 답변 상태',
  '사진·메뉴·서비스 정보 최신성',
  '지역·업종 검색 시 경쟁 업체와의 차이',
  '웹사이트·예약·문의 동선',
  '외국인 고객 질문에 대한 FAQ 콘텐츠',
]


const summaryPoints = [
  {
    label: '무엇을 하나요',
    text: 'Google 검색·지도, 외국어 웹사이트, Google Ads, AI 검색용 콘텐츠를 한 흐름으로 운영해 외국인 고객이 매장을 찾고 문의하도록 만듭니다.',
  },
  {
    label: '누구에게 맞나요',
    text: '외국인 손님을 실제로 받을 수 있는 식당·카페, 병원·피부과, 뷰티샵, 숙박·체험 매장에 맞습니다.',
  },
  {
    label: '비용은 얼마인가요',
    text: '월 150만 원부터 시작합니다. 업종, 작업 범위, 계약 기간에 따라 달라지며 부가세와 실제 광고비는 별도입니다.',
  },
  {
    label: '어디서부터 시작하나요',
    text: '광고 집행보다 먼저 현재 Google 검색·지도 노출 상태를 무료로 진단합니다.',
  },
]

const channelRows = [
  {
    channel: 'Google 검색·지도',
    moment: '방문 전이나 이동 중에 주변 업종을 검색하고 위치, 사진, 리뷰를 비교할 때',
    prepare: '프로필 정보, 최신 사진, 외국어 리뷰 답변',
    scope: '포함',
  },
  {
    channel: '외국어 웹사이트·블로그',
    moment: '가격, 예약 방법, 자주 묻는 질문을 확인할 때',
    prepare: '다국어 페이지, 문의·예약 경로',
    scope: '포함',
  },
  {
    channel: 'Google Ads',
    moment: '이미 업종이나 시술을 검색하고 있을 때',
    prepare: '도착 페이지, 문의 측정 설정',
    scope: '세팅·운영 포함, 광고비 별도',
  },
  {
    channel: 'AI 검색 (ChatGPT, Gemini 등)',
    moment: '추천이나 비교를 질문으로 물어볼 때',
    prepare: '질문에 답하는 콘텐츠, 일관된 브랜드 정보',
    scope: '포함',
  },
  {
    channel: 'Instagram',
    moment: '사진과 영상으로 분위기를 보고 메시지로 문의할 때',
    prepare: '계정 운영 인력, 외국어 응대',
    scope: '패키지 미포함',
  },
  {
    channel: '샤오홍슈',
    moment: '중국어권 고객이 여행 전에 후기를 찾아볼 때',
    prepare: '중국어 콘텐츠, 계정 운영',
    scope: '패키지 미포함',
  },
  {
    channel: '여행 예약 앱',
    moment: '숙박이나 체험을 앱 안에서 바로 예약할 때',
    prepare: '입점, 수수료 조건 확인',
    scope: '패키지 미포함',
  },
]

const pricingIncludes = [
  '웹사이트 또는 랜딩페이지 제작',
  'Google 비즈니스 프로필 관리',
  'Google Ads 세팅 및 운영',
  'AEO·GEO 콘텐츠 제작·발행',
  '검색 및 AI 답변 대응 구조 적용',
  '월간 성과 리포트',
]

const contractQuestions = [
  {
    question: '어느 나라, 어느 언어 고객부터 볼지 근거를 보여주나요?',
    check: '실제 검색어, 리뷰 언어, 방문 국적 같은 자료를 근거로 우선순위를 정하는지 확인합니다.',
  },
  {
    question: '월 비용에 무엇이 포함되고, 광고비는 따로인가요?',
    check: '대행 수수료, 제작비, 실제 광고비가 견적서에 구분되어 있는지 확인합니다.',
  },
  {
    question: 'Google 프로필, 광고 계정, 웹사이트는 누구 명의인가요?',
    check: '계약이 끝난 뒤에도 매장이 계정과 자료를 그대로 쓸 수 있는지 확인합니다.',
  },
  {
    question: '성과를 무엇으로 측정하나요?',
    check: '조회수만이 아니라 전화, 길찾기, 문의 같은 행동 수치를 원본 화면으로 볼 수 있는지 확인합니다.',
  },
  {
    question: '외국어 원고는 누가 쓰고 누가 검수하나요?',
    check: '번역기 결과를 그대로 올리는지, 현지 표현 검수와 매장 확인 절차가 있는지 확인합니다.',
  },
  {
    question: '리뷰는 어떤 방식으로 관리하나요?',
    check: 'Google은 대가를 주고받는 리뷰와 허위 리뷰를 금지합니다. 리뷰 작성을 대신해 준다는 제안은 피하는 편이 안전합니다.',
  },
  {
    question: '계약 기간과 중도 해지 조건은 어떻게 되나요?',
    check: '최소 계약 기간, 해지 통보 시점, 남은 작업물의 처리 방식을 계약서에서 확인합니다.',
  },
  {
    question: '병원이라면 외국인환자 유치 등록과 의료광고 기준을 확인하나요?',
    check: '등록 여부와 광고 심의 대상을 먼저 묻는 업체인지 확인합니다. 아래 법령 안내를 함께 보세요.',
  },
]

const medicalLawRows = [
  {
    topic: '유치 등록',
    rule: '외국인환자를 유치하려는 의료기관은 요건을 갖추어 시·도지사에게 등록해야 합니다. 의료기관이 아닌 유치 사업자도 따로 등록해야 합니다. 등록 유효기간은 3년입니다.',
    basis: '의료해외진출법 제6조 제1항·제2항·제6항',
  },
  {
    topic: '미등록 유치',
    rule: '등록하지 않고 외국인환자를 유치하면 3년 이하의 징역 또는 3천만 원 이하의 벌금에 처해질 수 있습니다.',
    basis: '의료해외진출법 제28조',
  },
  {
    topic: '국내 광고 제한',
    rule: '외국인환자를 유치하기 위한 국내광고는 금지되는 의료광고에 해당합니다.',
    basis: '의료법 제56조 제2항 제12호',
  },
  {
    topic: '광고 특례',
    rule: '등록한 의료기관은 국제공항, 면세점 등 법에서 정한 장소에서 외국어로 표기한 의료광고를 할 수 있습니다. 미리 심의를 받아야 하고, 치료 전후 비교 사진·영상은 쓸 수 없습니다.',
    basis: '의료해외진출법 제15조',
  },
  {
    topic: '등록 취소',
    rule: '광고 기준 위반, 미등록 사업자를 통한 소개·알선 등은 등록 취소 사유가 될 수 있습니다.',
    basis: '의료해외진출법 제24조',
  },
]

const faqs = [
  {
    question: '외국인마케팅 대행 비용은 얼마인가요?',
    answer:
      '블링크애드의 Google 통합 마케팅 패키지는 월 150만 원부터 시작합니다. 업종, 작업 범위, 계약 기간에 따라 달라지며 무료 진단 뒤에 매장에 맞는 견적을 안내해 드립니다. 부가세와 실제 Google Ads 광고비는 별도입니다.',
  },
  {
    question: '계약은 몇 개월부터 가능한가요?',
    answer:
      '1개월, 3개월, 6개월 계약 중에서 고를 수 있습니다. 검색 순위와 AI 답변 노출은 누적이 필요해서 3개월 이상 계약을 권해 드립니다.',
  },
  {
    question: '병원도 외국인 환자 대상 마케팅을 바로 시작할 수 있나요?',
    answer:
      '외국인환자를 유치하려는 의료기관은 먼저 시·도지사에게 유치 등록을 해야 합니다. 등록 여부와 의료광고 기준을 확인한 뒤에 Google 프로필, 다국어 홈페이지, 콘텐츠 순서로 진행합니다.',
  },
  {
    question: '외국인마케팅은 광고부터 시작해야 하나요?',
    answer:
      '광고보다 먼저 Google 프로필, 사진, 리뷰, 영업정보, 웹사이트 문의 동선을 정비하는 것이 안전합니다. 기본 정보가 약하면 광고 클릭이 생겨도 방문이나 문의 전환이 낮아질 수 있습니다.',
  },
  {
    question: '홈페이지가 없어도 외국인 고객 유입을 시작할 수 있나요?',
    answer:
      '초기에는 Google 비즈니스 프로필 관리만으로도 시작할 수 있습니다. 다만 서비스 설명, 가격대, 예약 안내, FAQ가 필요한 업종은 웹사이트나 랜딩페이지가 함께 있어야 신뢰와 전환에 유리합니다.',
  },
  {
    question: '식당, 병원, 뷰티 업종은 방식이 다르나요?',
    answer:
      '다릅니다. 식당은 메뉴와 결제, 병원·피부과는 시술 설명과 예약, 뷰티 업종은 사진과 리뷰가 더 중요합니다. 블링크애드는 업종별로 외국인 고객이 확인하는 정보를 다르게 정리합니다.',
  },
  {
    question: '외국인마케팅 대행 효과는 언제 확인할 수 있나요?',
    answer:
      'Google 프로필 정보 정비와 콘텐츠 반영은 비교적 빠르게 확인할 수 있지만, 검색 순위와 AI 답변 신호는 누적이 필요합니다. 그래서 월간 리포트로 조회, 검색어, 행동 데이터를 같이 봅니다.',
  },
]

const clusterLinks = [
  {
    title: '외국인 관광객 통계와 추이',
    href: '/blog/oigug-in-goangoanggaeg-tonggyeoa-chui-2026nyeon-oigug-inmaketing-i-jung-yohan-iyu',
    description: '방한 외국인 증가가 매장 마케팅 방식에 주는 영향을 정리했습니다.',
  },
  {
    title: '구글 비즈니스 프로필 관리',
    href: '/services',
    description: '지도, 리뷰, 사진, 게시물, 웹사이트 콘텐츠를 연결하는 서비스 구조입니다.',
  },
  {
    title: '외국인 마케팅 우리 업종도 될까요?',
    href: '/blog/oigug-in-maketing-uli-eobjongdo-doilkkayo',
    description: '업종 이름보다 중요한 네 가지 조건과 어려운 경우를 정리했습니다.',
  },
  {
    title: '병원 외국인 마케팅 대행 범위',
    href: '/blog/hospital-foreign-marketing',
    description: '병원이 블링크애드에 어디까지 맡길 수 있는지 안내합니다.',
  },
  {
    title: '외국인 구글광고 대행 선택 기준',
    href: '/blog/foreign-google-ads-agency-selection',
    description: '업체를 고르기 전에 확인할 세 가지를 정리했습니다.',
  },
  {
    title: '인플루언서 협찬과 구글마케팅 예산',
    href: '/blog/foreign-influencer-vs-google-marketing-budget',
    description: '외국인마케팅 예산을 어디에 먼저 쓸지 비교합니다.',
  },
  {
    title: '외국어 리뷰 관리 대행',
    href: '/blog/google-maps-foreign-language-review-management',
    description: '구글맵 외국어 후기 답변을 맡길 때 확인할 내용입니다.',
  },
  {
    title: '외국인 손님은 식당을 어떻게 찾을까',
    href: '/blog/how-foreign-customers-find-korean-restaurants',
    description: '식당 업종의 외국인 고객 검색 흐름을 설명합니다.',
  },
]

function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data),
      }}
    />
  )
}

export default function ForeignMarketingPage() {
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: '외국인마케팅 대행',
    serviceType: 'Foreign customer acquisition marketing',
    url: PAGE_URL,
    areaServed: {
      '@type': 'Country',
      name: 'KR',
    },
    provider: {
      '@type': 'Organization',
      name: 'BlinkAd',
      alternateName: ['블링크애드', 'Blink Ad'],
      url: SITE_URL,
      logo: `${SITE_URL}/logo-white-nav.png`,
    },
    description:
      'Google 비즈니스 프로필, 구글맵 리뷰, 다국어 콘텐츠, 웹사이트·블로그를 연결해 외국인 고객 유입과 문의 전환을 설계하는 외국인마케팅 대행 서비스입니다.',
    offers: [
      {
        '@type': 'Offer',
        availability: 'https://schema.org/InStock',
        url: `${PAGE_URL}#contact`,
        itemOffered: {
          '@type': 'Service',
          name: '외국인 고객 유입 무료 진단',
        },
      },
      {
        '@type': 'AggregateOffer',
        name: 'Google 통합 마케팅 패키지 월 이용료',
        priceCurrency: 'KRW',
        lowPrice: 1500000,
        url: `${PAGE_URL}#pricing`,
      },
    ],
  }

  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: '외국인마케팅 대행사',
    url: PAGE_URL,
    inLanguage: 'ko',
    dateModified: LAST_MODIFIED,
    author: { '@type': 'Organization', name: 'BlinkAd', url: SITE_URL },
  }


  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: '홈',
        item: SITE_URL,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: '외국인마케팅 대행사',
        item: PAGE_URL,
      },
    ],
  }

  return (
    <div className="min-h-screen bg-black text-white selection:bg-brand-blue selection:text-white">
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={webPageSchema} />

      <Navbar />

      <main>
        <section className="relative overflow-hidden border-b border-white/5 bg-black px-5 pb-20 pt-32 md:px-6 md:pb-28 md:pt-40">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_18%,rgba(30,111,255,0.22),transparent_32%),radial-gradient(circle_at_18%_82%,rgba(255,255,255,0.08),transparent_28%)]" />
          <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-[0.96fr_1.04fr] lg:gap-16">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.24em] text-brand-blue">Foreign Customer Marketing</p>
              <h1 className="mt-5 max-w-4xl text-[2.7rem] font-black leading-[1.04] tracking-tight text-white md:text-6xl lg:text-7xl keep-all">
                외국인마케팅,
                <br />
                구글에서 발견되고
                <br />
                문의까지 이어지게 만듭니다.
              </h1>
              <p className="mt-7 max-w-2xl text-base leading-8 text-gray-300 md:text-xl md:leading-9 keep-all">
                블링크애드는 Google 비즈니스 프로필, 구글맵 리뷰, 다국어 콘텐츠, 웹사이트·블로그를 연결해 외국인 고객이 검색하고 비교하고 문의하는 흐름을 설계합니다.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-black transition-colors hover:bg-gray-200 md:text-base"
                >
                  외국인 고객 유입 무료진단
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:border-white/35 hover:bg-white/10 md:text-base"
                >
                  서비스 구조 보기
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-x-10 -top-6 h-24 rounded-full bg-brand-blue/20 blur-3xl" />
              <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[#07101d] p-5 shadow-2xl shadow-black/40 md:p-7">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-blue">Google Visibility Check</p>
                    <p className="mt-2 text-2xl font-black text-white">외국인 고객 유입 진단</p>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-black">
                    <Search className="h-6 w-6" />
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  {[
                    ['지도 노출', 'Maps'],
                    ['리뷰 언어', 'Review'],
                    ['사진 최신성', 'Photo'],
                    ['문의 동선', 'Lead'],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                      <p className="text-xs font-semibold text-gray-400">{value}</p>
                      <p className="mt-2 text-lg font-black text-white keep-all">{label}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-3xl bg-white p-5 text-black">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-gray-500">Search Journey</p>
                      <p className="mt-2 text-2xl font-black tracking-tight">검색 → 비교 → 문의</p>
                    </div>
                    <Globe2 className="h-7 w-7 text-brand-blue" />
                  </div>
                  <div className="mt-5 space-y-3">
                    {['Google Maps에서 발견', '사진과 리뷰로 비교', '웹사이트와 FAQ로 확신', '상담·예약으로 전환'].map((item, index) => (
                      <div key={item} className="flex items-center gap-3 rounded-2xl bg-gray-100 px-4 py-3">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-black text-xs font-black text-white">
                          {index + 1}
                        </span>
                        <span className="text-sm font-bold keep-all">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>


        <section className="border-b border-white/5 bg-[#050505] px-5 py-14 md:px-6 md:py-16">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
              <h2 className="text-2xl font-black tracking-tight text-white md:text-3xl keep-all">핵심 요약</h2>
              <p className="text-xs text-gray-500">작성·검수 블링크애드 콘텐츠팀 · 최종 수정 {LAST_MODIFIED_LABEL}</p>
            </div>
            <dl className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
              {summaryPoints.map((point) => (
                <div key={point.label} className="rounded-3xl border border-white/10 bg-white/[0.045] p-6">
                  <dt className="text-sm font-bold text-brand-blue">{point.label}</dt>
                  <dd className="mt-3 text-base leading-8 text-gray-200 keep-all">{point.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="bg-[#050505] px-5 py-20 md:px-6 md:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-blue">Who needs it</p>
              <h2 className="mt-4 text-3xl font-black tracking-tight text-white md:text-5xl keep-all">
                외국인 고객을 받을 수 있는 업종이라면, 검색 기준부터 달라져야 합니다.
              </h2>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
              {industries.map((industry) => (
                <div key={industry} className="rounded-2xl border border-white/10 bg-white/[0.045] p-4">
                  <Store className="h-5 w-5 text-brand-blue" />
                  <p className="mt-4 text-sm font-bold text-white keep-all">{industry}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-white/5 bg-black px-5 py-20 md:px-6 md:py-28">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-[0.78fr_1.22fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-blue">Problem</p>
              <h2 className="mt-4 text-3xl font-black tracking-tight text-white md:text-5xl keep-all">
                외국인마케팅은 번역보다 먼저 발견 구조를 봐야 합니다.
              </h2>
              <p className="mt-6 text-base leading-8 text-gray-400 keep-all">
                외국인 고객은 네이버보다 Google 검색, Google Maps, 리뷰, 사진, 웹사이트를 먼저 확인하는 경우가 많습니다. 그래서 광고만 집행하기보다 검색과 지도에서 신뢰를 만드는 기본 구조가 먼저 필요합니다.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {problems.map((problem) => {
                const Icon = problem.icon
                return (
                  <article key={problem.title} className="rounded-3xl border border-white/10 bg-white/[0.045] p-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-blue/15 text-brand-blue">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-6 text-xl font-black text-white keep-all">{problem.title}</h3>
                    <p className="mt-4 text-sm leading-7 text-gray-400 keep-all">{problem.description}</p>
                  </article>
                )
              })}
            </div>
          </div>
        </section>


        <section id="channels" className="border-b border-white/5 bg-black px-5 py-20 md:px-6 md:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-blue">Channels</p>
              <h2 className="mt-4 text-3xl font-black tracking-tight text-white md:text-5xl keep-all">외국인 고객은 어떤 채널에서 매장을 찾나요?</h2>
              <p className="mt-6 text-base leading-8 text-gray-400 keep-all">
                채널마다 고객이 쓰는 순간과 준비할 것이 다릅니다. 블링크애드는 Google 검색·지도와 웹사이트, AI 검색을 중심으로 운영하고, 패키지에 없는 채널은 아래 표에 구분해 두었습니다.
              </p>
            </div>
            <div className="mt-10 overflow-x-auto rounded-3xl border border-white/10">
              <table className="w-full min-w-[720px] border-collapse">
                <thead className="bg-white/[0.06]">
                  <tr>
                    <th scope="col" className="px-4 py-4 text-left text-xs font-bold uppercase tracking-[0.08em] text-gray-400">채널</th>
                    <th scope="col" className="px-4 py-4 text-left text-xs font-bold uppercase tracking-[0.08em] text-gray-400">고객이 쓰는 순간</th>
                    <th scope="col" className="px-4 py-4 text-left text-xs font-bold uppercase tracking-[0.08em] text-gray-400">먼저 준비할 것</th>
                    <th scope="col" className="px-4 py-4 text-left text-xs font-bold uppercase tracking-[0.08em] text-gray-400">블링크애드 패키지</th>
                  </tr>
                </thead>
                <tbody>
                  {channelRows.map((row) => (
                    <tr key={row.channel} className="border-t border-white/10">
                      <th scope="row" className="px-4 py-4 text-left align-top text-sm font-black text-white keep-all">{row.channel}</th>
                      <td className="px-4 py-4 align-top text-sm leading-7 text-gray-300 keep-all">{row.moment}</td>
                      <td className="px-4 py-4 align-top text-sm leading-7 text-gray-300 keep-all">{row.prepare}</td>
                      <td className="px-4 py-4 align-top text-sm leading-7 text-gray-300 keep-all">{row.scope}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="bg-[#050505] px-5 py-20 md:px-6 md:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-blue">BlinkAd Method</p>
                <h2 className="mt-4 text-3xl font-black tracking-tight text-white md:text-5xl keep-all">
                  구글맵, 리뷰, 콘텐츠, AI 검색까지 하나의 흐름으로 연결합니다.
                </h2>
                <p className="mt-6 text-base leading-8 text-gray-400 keep-all">
                  블링크애드는 외국인마케팅 대행을 단발 광고가 아니라 브랜드 자산 정비로 봅니다. 고객이 실제로 확인하는 접점을 순서대로 정리하고 매달 데이터를 보며 개선합니다.
                </p>
              </div>
              <div className="space-y-4">
                {processSteps.map((step, index) => (
                  <article key={step.title} className="grid grid-cols-[auto_1fr] gap-5 rounded-3xl border border-white/10 bg-white/[0.045] p-5">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-sm font-black text-black">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 className="text-lg font-black text-white keep-all">{step.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-gray-400 keep-all">{step.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>


        <section id="case" className="border-t border-white/5 bg-black px-5 py-20 md:px-6 md:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-blue">Measured Result</p>
              <h2 className="mt-4 text-3xl font-black tracking-tight text-white md:text-5xl keep-all">실제 매장에서는 어떤 숫자가 나왔나요?</h2>
              <p className="mt-6 text-base leading-8 text-gray-400 keep-all">
                헤어살롱, 카페, 안과, 한식당 네 곳을 2~5개월 운영하며 측정한 숫자입니다. 화면을 내리면 시작 시점과 운영 후를 그래프로 비교해 볼 수 있습니다.
              </p>
            </div>
            <ForeignCaseCharts />
          </div>
        </section>

        <section id="pricing" className="border-t border-white/5 bg-[#050505] px-5 py-20 md:px-6 md:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-blue">Pricing</p>
              <h2 className="mt-4 text-3xl font-black tracking-tight text-white md:text-5xl keep-all">외국인마케팅 대행 비용은 얼마인가요?</h2>
              <p className="mt-6 text-base leading-8 text-gray-400 keep-all">
                Google 통합 마케팅 패키지는 월 150만 원부터 시작합니다. 업종, 작업 범위, 계약 기간에 따라 달라지며 무료 진단 뒤에 매장에 맞는 견적을 안내해 드립니다.
              </p>
            </div>
            <div className="mt-10 rounded-[32px] border border-white/10 bg-white/[0.045] p-6 md:p-8">
              <p className="text-sm font-bold text-brand-blue">월 이용료</p>
              <p className="mt-3 text-4xl font-black tracking-tight text-white md:text-5xl">월 150만 원부터</p>
            </div>
            <p className="mt-4 text-xs leading-6 text-gray-500 keep-all">부가세 별도. 실제 Google Ads 광고비는 이용료와 따로 청구됩니다.</p>
            <div className="mt-10 rounded-[32px] border border-white/10 bg-white/[0.045] p-5 md:p-7">
              <h3 className="text-xl font-black text-white">이용료에 포함된 작업</h3>
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {pricingIncludes.map((item) => (
                  <div key={item} className="flex items-start gap-3 rounded-2xl bg-black/40 p-4">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue" />
                    <p className="text-sm font-semibold leading-6 text-gray-200 keep-all">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="questions" className="border-t border-white/5 bg-black px-5 py-20 md:px-6 md:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-blue">Before You Sign</p>
              <h2 className="mt-4 text-3xl font-black tracking-tight text-white md:text-5xl keep-all">대행사와 계약하기 전에 무엇을 물어봐야 하나요?</h2>
              <p className="mt-6 text-base leading-8 text-gray-400 keep-all">
                블링크애드를 포함해 어느 업체와 상담하든 아래 여덟 가지를 먼저 물어보시길 권해 드립니다.
              </p>
            </div>
            <ol className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
              {contractQuestions.map((item, index) => (
                <li key={item.question} className="grid grid-cols-[auto_1fr] gap-5 rounded-3xl border border-white/10 bg-white/[0.045] p-5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-sm font-black text-black">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="text-lg font-black text-white keep-all">{item.question}</h3>
                    <p className="mt-2 text-sm leading-7 text-gray-400 keep-all">{item.check}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="medical-law" className="border-t border-white/5 bg-[#050505] px-5 py-20 md:px-6 md:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-blue">For Clinics</p>
              <h2 className="mt-4 text-3xl font-black tracking-tight text-white md:text-5xl keep-all">병원은 외국인 환자 마케팅 전에 무엇을 확인해야 하나요?</h2>
              <p className="mt-6 text-base leading-8 text-gray-400 keep-all">
                병원과 의원은 일반 매장과 달리 유치 등록과 의료광고 기준을 먼저 확인해야 합니다. 법령 원문을 기준으로 정리했습니다.
              </p>
            </div>
            <div className="mt-10 overflow-x-auto rounded-3xl border border-white/10">
              <table className="w-full min-w-[720px] border-collapse">
                <thead className="bg-white/[0.06]">
                  <tr>
                    <th scope="col" className="px-4 py-4 text-left text-xs font-bold uppercase tracking-[0.08em] text-gray-400">항목</th>
                    <th scope="col" className="px-4 py-4 text-left text-xs font-bold uppercase tracking-[0.08em] text-gray-400">내용</th>
                    <th scope="col" className="px-4 py-4 text-left text-xs font-bold uppercase tracking-[0.08em] text-gray-400">근거 조문</th>
                  </tr>
                </thead>
                <tbody>
                  {medicalLawRows.map((row) => (
                    <tr key={row.topic} className="border-t border-white/10">
                      <th scope="row" className="px-4 py-4 text-left align-top text-sm font-black text-white keep-all">{row.topic}</th>
                      <td className="px-4 py-4 align-top text-sm leading-7 text-gray-300 keep-all">{row.rule}</td>
                      <td className="px-4 py-4 align-top text-sm leading-7 text-gray-300 keep-all">{row.basis}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-xs leading-6 text-gray-500 keep-all">
              의료해외진출법은 「의료 해외진출 및 외국인환자 유치 지원에 관한 법률」(시행 2026. 5. 12.)을, 의료법은 시행 2026. 12. 10. 기준을 말합니다. 2026년 12월 11일 
              <a href="https://www.law.go.kr/법령/의료해외진출및외국인환자유치지원에관한법률" target="_blank" rel="noopener noreferrer" className="underline">
                국가법령정보센터
              </a>
              에서 확인했습니다. 일반적인 안내이며, 개별 광고가 기준에 맞는지는 관할 기관이나 법률 전문가에게 확인하시기 바랍니다.
            </p>
          </div>
        </section>

        <section className="border-y border-white/5 bg-black px-5 py-20 md:px-6 md:py-28">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-blue">Free Diagnosis</p>
              <h2 className="mt-4 text-3xl font-black tracking-tight text-white md:text-5xl keep-all">
                상담 전에 먼저 확인할 항목을 데이터로 정리합니다.
              </h2>
              <p className="mt-6 text-base leading-8 text-gray-400 keep-all">
                무료 진단은 광고비 제안서가 아니라 현재 발견 구조를 확인하는 작업입니다. 외국인 고객이 찾고, 비교하고, 문의하기 전 어디에서 이탈하는지 먼저 봅니다.
              </p>
              <Link
                href="#contact"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-blue px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-blue-600 md:text-base"
              >
                구글맵 외국인 노출 진단 신청
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="rounded-[32px] border border-white/10 bg-white/[0.045] p-5 md:p-7">
              <div className="flex items-center gap-3">
                <ClipboardCheck className="h-6 w-6 text-brand-blue" />
                <h3 className="text-xl font-black text-white">진단 체크리스트</h3>
              </div>
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {diagnosisItems.map((item) => (
                  <div key={item} className="flex items-start gap-3 rounded-2xl bg-black/40 p-4">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue" />
                    <p className="text-sm font-semibold leading-6 text-gray-200 keep-all">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#050505] px-5 py-20 md:px-6 md:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-blue">Content Hub</p>
              <h2 className="mt-4 text-3xl font-black tracking-tight text-white md:text-5xl keep-all">
                외국인마케팅 자료를 공식 사이트 안에서 연결합니다.
              </h2>
            </div>
            <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
              {clusterLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group rounded-3xl border border-white/10 bg-white/[0.045] p-6 transition-colors hover:border-brand-blue/45 hover:bg-brand-blue/10"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-black">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <h3 className="mt-6 text-xl font-black text-white keep-all">{link.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-gray-400 keep-all">{link.description}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-brand-blue">
                    자세히 보기
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-white/5 bg-black px-5 py-20 md:px-6 md:py-28">
          <div className="mx-auto max-w-4xl">
            <div className="text-center">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-blue">FAQ</p>
              <h2 className="mt-4 text-3xl font-black tracking-tight text-white md:text-5xl keep-all">
                외국인마케팅 대행 전 자주 묻는 질문
              </h2>
            </div>
            <div className="mt-10 space-y-4">
              {faqs.map((faq) => (
                <article key={faq.question} className="rounded-3xl border border-white/10 bg-white/[0.045] p-6">
                  <div className="flex items-start gap-4">
                    <ShieldCheck className="mt-1 h-6 w-6 shrink-0 text-brand-blue" />
                    <div>
                      <h3 className="text-lg font-black text-white keep-all">{faq.question}</h3>
                      <p className="mt-3 text-sm leading-7 text-gray-400 keep-all">{faq.answer}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <Contact />
      </main>

      <Footer />
    </div>
  )
}
