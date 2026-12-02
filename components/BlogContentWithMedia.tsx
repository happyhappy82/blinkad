import { Fragment } from 'react'
import type { SiteLanguage } from '@/lib/site-languages'
import BlogMapsKeywordFigure from './BlogMapsKeywordFigure'
import BlogInquiryGapFigure from './BlogInquiryGapFigure'
import BlogLanguageSwitchFigure from './BlogLanguageSwitchFigure'
import BlogClinicNavigationFigure from './BlogClinicNavigationFigure'
import BlogGeoCoffeePhoto from './BlogGeoCoffeePhoto'
import BlogGeoInstallationFigure from './BlogGeoInstallationFigure'
import BlogCafeTravelerFigure from './BlogCafeTravelerFigure'
import BlogEnglishMenuFigure from './BlogEnglishMenuFigure'

const MEDIA_INSERTIONS = [
  {
    postId: 'google-jidoeneun-naoneunde-mun-euiga-eobsdamyeon-eodibuteo-bolkka',
    after: '<p>이 표는 원인을 확정하는 공식이 아닙니다. 다만 모든 문제를 노출 부족으로 몰아가지 않고, 점검 순서를 정하는 데 쓸 수 있습니다.</p>',
    Figure: BlogInquiryGapFigure,
  },
  {
    postId: 'add-multilingual-pages-existing-hospital-website',
    after: '<p>이렇게 나누면 <strong>이번에 필요한 추가 작업의 견적</strong>을 요청하기 쉽습니다. 실제 비용은 추가 제작과 기존 시스템 연동 범위를 확인한 뒤 비교하셔야 합니다.</p>',
    Figure: BlogLanguageSwitchFigure,
  },
  {
    postId: 'hospital-website-content-structure',
    after: '<p>제작사에는 페이지별 목적, 들어갈 항목, 병원 측 확인 담당자를 정리한 구성표를 요청하세요. 주요 안내는 각각 공유할 수 있는 고유 주소를 두고, 첫 화면을 거치지 않고 해당 주소로 들어와도 병원명과 안내 주제를 알 수 있게 구성합니다.</p>',
    Figure: BlogClinicNavigationFigure,
  },
  {
    postId: 'geo-marketing-brand-description',
    after: '<h2>소개가 달라지면 고객이 기대하는 것도 달라집니다</h2>',
    Figure: BlogGeoCoffeePhoto,
  },
  {
    postId: 'geo-marketing-brand-description',
    after: '<p>설치와 교육이 강점이라면 홈페이지에서도 그 내용을 읽을 수 있어야 합니다. ‘처음부터 끝까지 책임지는 전문 업체’라는 문장만으로는 고객이 어떤 도움을 받는지 알기 어렵습니다.</p>',
    Figure: BlogGeoInstallationFigure,
  },
  {
    postId: 'how-foreign-tourists-find-and-visit-korean-cafes',
    after: '<p>여행 전에는 검색, 소셜 콘텐츠와 여행 정보를 통해 후보를 발견하고, 현장에서는 지도에서 가까운 카페를 다시 찾을 수 있습니다. 관심을 만든 채널과 마지막 길찾기가 발생하는 채널이 다를 수 있다는 뜻입니다.</p>',
    Figure: BlogCafeTravelerFigure,
  },
  {
    postId: 'yeong-eo-menyupan-mandeuneun-beob-oigug-in-sonnim-i-gugeulmaeb-eseo-siljelo-boneungeos-eun',
    after: '따라서 영어 메뉴판은 매장 안에서만 보여주면 늦습니다. 구글 비즈니스 프로필, 구글맵 사진, 메뉴 링크, 리뷰 답글과 함께 정리되어야 합니다.',
    Figure: BlogEnglishMenuFigure,
  },
]

const MAPS_KEYWORD_POST = 'homepage-seo-new-customer-keywords'
const MAPS_KEYWORD_ANCHORS: Record<SiteLanguage, string> = {
  ko: "<p>‘기미와 잡티 차이’를 찾는 사람은 두 가지가 어떻게 다른지 궁금할 수 있습니다. ‘강남 기미 피부과’를 찾는 사람이라면 어디에서 진료받을지 비교하고 있을 수 있겠지요.</p>",
  en: "<p>Someone searching for “melasma vs dark spots” may want to understand the difference. Someone searching for a “melasma dermatologist Gangnam” may be comparing where to seek care.</p>",
  ja: "<p>「肝斑とシミの違い」を検索する方は、どう見分けるのか知りたいのかもしれません。「江南 肝斑 皮膚科」と検索する方なら、どの医院で診てもらうかを比べている可能性があります。</p>",
  zh: "<p>搜索“黄褐斑和色斑的区别”的人，可能想了解两者有什么不同。搜索“江南 黄褐斑 皮肤科”的人，则可能正在比较去哪家医院就诊。</p>",
}

interface Props {
  language?: SiteLanguage
  postId: string
  html: string
  className: string
}

export default function BlogContentWithMedia({ postId, html, className, language = 'ko' }: Props) {
  const media = postId === MAPS_KEYWORD_POST
    ? [{
      postId,
      after: MAPS_KEYWORD_ANCHORS[language],
      Figure: () => <BlogMapsKeywordFigure language={language} />,
    }]
    : language === 'ko' ? MEDIA_INSERTIONS : []

  const insertions = media
    .filter(item => item.postId === postId)
    .map(item => ({ ...item, markerPosition: html.indexOf(item.after) }))
    .filter(item => item.markerPosition >= 0)
    .map(item => ({ ...item, splitAt: item.markerPosition + item.after.length }))
    .sort((a, b) => a.splitAt - b.splitAt)

  if (insertions.length === 0) {
    return <div className={className} dangerouslySetInnerHTML={{ __html: html }} />
  }

  return (
    <>
      {insertions.map(({ Figure, splitAt }, index) => (
        <Fragment key={splitAt}>
          <div className={className} dangerouslySetInnerHTML={{
            __html: html.slice(index === 0 ? 0 : insertions[index - 1].splitAt, splitAt),
          }} />
          <Figure />
        </Fragment>
      ))}
      <div className={className} dangerouslySetInnerHTML={{ __html: html.slice(insertions[insertions.length - 1].splitAt) }} />
    </>
  )
}
