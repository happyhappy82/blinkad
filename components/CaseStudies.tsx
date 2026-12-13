'use client';

import React, { useState } from 'react';
import { FadeIn } from './ui/FadeIn';
import ForeignCaseCharts from './ForeignCaseCharts';

type CaseTab = 1 | 2 | 3 | 4;

const CASE_TABS: { id: CaseTab; client: string; metric: string; metricLabel: string }[] = [
  { id: 1, client: '서울 관광상권 헤어살롱', metric: '26.6% → 97%', metricLabel: '외국어 사용자 비중' },
  { id: 2, client: '부산 관광상권 카페', metric: '73 → 676회', metricLabel: 'Google 프로필 노출 (하루)' },
  { id: 3, client: '서울 안과', metric: '0 → 2,937회', metricLabel: '외국어 글 검색 노출 (한 주)' },
  { id: 4, client: '북촌 한식당', metric: '56,719회', metricLabel: 'Google 프로필 조회수' },
];

const CaseStudies: React.FC = () => {
  const [activeTab, setActiveTab] = useState<CaseTab>(1);

  return (
    <section id="casestudies" className="py-20 md:py-32 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-6">
        <FadeIn className="mb-8 md:mb-10">
          <p className="text-brand-blue text-sm font-semibold tracking-wider uppercase mb-4">Project Cases</p>
          <h1 className="text-3xl md:text-5xl font-bold mb-4 keep-all">데이터로 확인한 프로젝트 사례입니다.</h1>
          <p className="text-base md:text-lg text-gray-400 keep-all leading-relaxed">
            매장을 누르면 운영하며 측정한 숫자를 볼 수 있습니다.
          </p>
        </FadeIn>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3" role="tablist" aria-label="사례 선택">
          {CASE_TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-2xl border p-4 md:p-5 text-left transition-colors ${
                  active
                    ? 'border-brand-blue bg-brand-blue/15'
                    : 'border-white/10 bg-white/[0.03] hover:border-white/25'
                }`}
              >
                <p className={`text-xs md:text-sm keep-all ${active ? 'text-white' : 'text-gray-400'}`}>{tab.client}</p>
                <p className="mt-3 text-lg md:text-2xl font-bold text-white whitespace-nowrap">{tab.metric}</p>
                <p className="mt-1 text-[11px] md:text-xs text-gray-500 keep-all">{tab.metricLabel}</p>
              </button>
            );
          })}
        </div>

        <ForeignCaseCharts only={activeTab} />

        <p className="mt-8 text-xs leading-relaxed text-gray-500 keep-all">
          고객사 보호를 위해 상호, 지점명, 계정 화면, 고유 주소는 공개하지 않습니다.
        </p>
      </div>
    </section>
  );
};

export default CaseStudies;
