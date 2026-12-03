import { Award, Users, Briefcase } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

type TimelineItem = {
  date?: string
  period?: string
  title: string
  sub: string
  badge?: string
}

type SectionProps = {
  title: string
  icon: React.ReactNode
  items: TimelineItem[]
  colorScheme: {
    bg: string
    icon: string
    text: string
    border: string
    badge: string
  }
}

function TimelineSection({ title, icon, items, colorScheme }: SectionProps) {
  return (
    <div>
      <div className="flex items-center gap-2.5 mb-4">
        <div className={`${colorScheme.bg} p-2 rounded-lg`}>
          {icon}
        </div>
        <h3 className="text-lg font-bold text-gray-800">{title}</h3>
      </div>
      <div className="space-y-3.5">
        {items.map((item, index) => (
          <div key={index} className="flex gap-3">
            <div className={`flex-shrink-0 w-24 text-xs font-semibold ${colorScheme.text} pt-0.5 leading-tight`}>
              {item.date ?? item.period}
            </div>
            <div className={`flex-1 border-l-2 ${colorScheme.border} pl-3`}>
              <h4 className="font-semibold text-sm text-gray-800 leading-tight">{item.title}</h4>
              <p className="text-xs text-gray-500 mt-0.5">{item.sub}</p>
              {item.badge && (
                <span className={`inline-block mt-1 text-xs font-medium ${colorScheme.badge} px-1.5 py-0.5 rounded`}>
                  {item.badge}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

const careers: TimelineItem[] = [
  {
    period: "2026.07 ~ 2026.08",
    title: "IBK기업은행 카드지원부 IT 인턴",
    sub: "IBK기업은행",
  },
]

const awards: TimelineItem[] = [
  {
    date: "2026.09",
    title: "IBK기업은행 35기 IT 청년인턴 우수인턴",
    sub: "IBK기업은행",
    badge: "우수인턴",
  },
  {
    date: "2026.03",
    title: "LG유플러스 유레카 SW 최종융합프로젝트 경진대회",
    sub: "LG유플러스, 멀티캠퍼스",
    badge: "최우수상 1등",
  },
  {
    date: "2026.01",
    title: "제 1회 대학 연합 해커톤 ASCII-THON",
    sub: "아주대, 서울시립대, 인하대, 중앙대",
    badge: "서비스 개발 트랙 장려상",
  },
  {
    date: "2025.04",
    title: "BUIDL AI 2025 Hackathon",
    sub: "BUIDL AI",
    badge: "Upstage 트랙 3등",
  },
  {
    date: "2025.03",
    title: "인하대 AI 해커톤",
    sub: "나눔엔젤스 × 인하대 블록체인센터",
    badge: "우수상",
  },
]

const activities: TimelineItem[] = [
  {
    period: "2025.08 ~ 2026.03",
    title: "LG유플러스 유레카 3기 프론트엔드 개발자 과정 수료",
    sub: "IT·FE 전반 과정 수료 / 팀 프로젝트 3회 및 수상",
  },
  {
    period: "2025.06 ~ 2025.12",
    title: "인천 외국인종합지원센터 '외국인 산재보험 가이드' 앱 출시",
    sub: "개발팀장 / UI 구축 및 AWS 배포·출시·상용화",
  },
  {
    period: "2025.03 ~ 2025.06",
    title: "인하대 전기전자공학부 생성형AI 연구실 학부연구생",
    sub: "생성형 AI 논문 스터디 및 Upstage AI 서비스 수상",
  },
  {
    period: "2024.09 ~ 2024.12",
    title: "인하대 전자공학과 CVIP Lab 학부연구생",
    sub: "CVIP 관련 최신 논문 분석 및 스터디",
  },
  {
    period: "2024.03 ~ 2025.12",
    title: "멋쟁이 사자처럼 12기 FE 이수 / 13기 개발 운영진",
    sub: "HTML/CSS·JS·React 커리큘럼 이수, 프로젝트 개발 및 운영진 활동",
  },
  {
    period: "2024.01 ~ 2024.12",
    title: "정보통신공학과 학생회장 직무대행 및 학생부회장",
    sub: "행사 기획·진행 및 학과 대내외 리스크·이슈 관리",
  },
  {
    period: "2024.06 ~ 2024.06",
    title: "차세대반도체컨소시엄 반도체 회로해석 실습 교육 수료",
    sub: "회로 해석 및 실습 교육 이수(16H), 반도체 회로 해석 역량 습득",
  },
]

export default function AchievementsSection() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* 왼쪽: Awards + Career */}
      <div className="space-y-4">
        <Card className="shadow-lg border-0 bg-white/90 backdrop-blur-sm hover:shadow-xl transition-shadow duration-300">
          <CardContent className="p-5">
            <TimelineSection
              title="Awards"
              icon={<Award className="h-5 w-5 text-yellow-600" />}
              items={awards}
              colorScheme={{
                bg: "bg-yellow-50",
                icon: "text-yellow-600",
                text: "text-yellow-600",
                border: "border-yellow-200",
                badge: "bg-yellow-50 text-yellow-700",
              }}
            />
          </CardContent>
        </Card>

        <Card className="shadow-lg border-0 bg-white/90 backdrop-blur-sm hover:shadow-xl transition-shadow duration-300">
          <CardContent className="p-5">
            <TimelineSection
              title="Career"
              icon={<Briefcase className="h-5 w-5 text-green-600" />}
              items={careers}
              colorScheme={{
                bg: "bg-green-50",
                icon: "text-green-600",
                text: "text-green-600",
                border: "border-green-200",
                badge: "bg-green-50 text-green-700",
              }}
            />
          </CardContent>
        </Card>
      </div>

      {/* 오른쪽: Activities */}
      <Card className="shadow-lg border-0 bg-white/90 backdrop-blur-sm hover:shadow-xl transition-shadow duration-300">
        <CardContent className="p-5">
          <TimelineSection
            title="Activities"
            icon={<Users className="h-5 w-5 text-blue-600" />}
            items={activities}
            colorScheme={{
              bg: "bg-blue-50",
              icon: "text-blue-600",
              text: "text-blue-600",
              border: "border-blue-200",
              badge: "bg-blue-50 text-blue-700",
            }}
          />
        </CardContent>
      </Card>
    </div>
  )
}
