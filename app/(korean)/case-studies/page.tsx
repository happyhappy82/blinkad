import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import CaseStudies from '@/components/CaseStudies'
import Footer from '@/components/Footer'
import Navbar from '@/components/Navbar'
import { languageAlternates } from '@/lib/site-languages'

export const metadata: Metadata = {
  alternates: { canonical: '/case-studies', languages: languageAlternates('/case-studies') },
  title: '프로젝트 사례 - BlinkAd',
  description: '블링크애드가 Google 검색·지도, 다국어 홈페이지, 광고를 운영하며 측정한 헤어살롱·카페·안과·한식당 사례를 확인하세요.',
}

export default function CaseStudiesPage() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-brand-blue selection:text-white">
      <Navbar />

      <main className="pt-8 md:pt-12">
        <CaseStudies />

        <section className="bg-[#050505] border-t border-white/10 py-16 md:py-24">
          <div className="max-w-4xl mx-auto px-5 md:px-6 text-center">
            <p className="text-brand-blue text-sm font-semibold tracking-wider uppercase mb-5">Next Project</p>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6 keep-all">
              AEO,GEO 진단
              <br />
              무료로 해드립니다.
            </h2>
            <p className="text-base md:text-lg text-gray-400 mb-8 keep-all leading-relaxed">
              현재 검색, 지도, AI 답변 노출 상태를 먼저 확인하고 가장 빠르게 개선할 지점을 제안드립니다.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-white text-black px-7 py-3.5 rounded-full text-sm md:text-base font-semibold hover:bg-gray-200 transition-colors group"
            >
              무료 진단 신청하기
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
