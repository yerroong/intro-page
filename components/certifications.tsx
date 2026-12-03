import { Languages, Briefcase, Award } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

type CertItem = {
  name: string
  issuer: string
  date: string
  pending?: boolean
}

const languageCerts: CertItem[] = [
  {
    name: "토익스피킹(TOEIC Speaking) IH(140점)",
    issuer: "한국TOEIC위원회",
    date: "26.11.14",
  },
]

const professionalCerts: CertItem[] = [
  {
    name: "데이터분석준전문가(ADsP)",
    issuer: "한국데이터산업진흥원장",
    date: "25.03.21",
  },
  {
    name: "(예정) 정보처리기사",
    issuer: "한국산업인력공단",
    date: "26.12.18",
    pending: true,
  },
]

const otherCerts: CertItem[] = [
  {
    name: "제2종 보통운전면허",
    issuer: "충청남도경찰청장",
    date: "26.12.02",
  },
]

type CertSectionProps = {
  title: string
  icon: React.ReactNode
  items: CertItem[]
  colorScheme: {
    bg: string
    text: string
    border: string
  }
  className?: string
}

function CertSection({ title, icon, items, colorScheme, className = "" }: CertSectionProps) {
  return (
    <div className={className}>
      <div className="flex items-center gap-2 mb-3">
        <div className={`${colorScheme.bg} p-2 rounded-lg`}>
          {icon}
        </div>
        <h3 className="text-lg font-bold text-gray-800">{title}</h3>
      </div>
      <div className="space-y-3.5">
        {items.map((cert, index) => (
          <div key={index} className={`flex gap-3 ${cert.pending ? "opacity-40" : ""}`}>
            <div className={`flex-shrink-0 w-20 text-xs font-semibold ${colorScheme.text} pt-0.5`}>
              {cert.date}
            </div>
            <div className={`flex-1 border-l-2 ${colorScheme.border} pl-3`}>
              <h4 className="font-semibold text-sm text-gray-800 leading-tight">{cert.name}</h4>
              <p className="text-xs text-gray-500 mt-1">{cert.issuer}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Certifications() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* 왼쪽: 어학 + 기타 */}
      <Card className="shadow-lg border-0 bg-white/90 backdrop-blur-sm hover:shadow-xl transition-shadow duration-300">
        <CardContent className="p-5">
          <CertSection
            title="Language"
            icon={<Languages className="h-5 w-5 text-blue-600" />}
            items={languageCerts}
            colorScheme={{
              bg: "bg-blue-50",
              text: "text-blue-600",
              border: "border-blue-200",
            }}
            className="mb-5"
          />
          
          <CertSection
            title="Others"
            icon={<Award className="h-5 w-5 text-purple-600" />}
            items={otherCerts}
            colorScheme={{
              bg: "bg-purple-50",
              text: "text-purple-600",
              border: "border-purple-200",
            }}
          />
        </CardContent>
      </Card>

      {/* 오른쪽: 직무관련 */}
      <Card className="shadow-lg border-0 bg-white/90 backdrop-blur-sm hover:shadow-xl transition-shadow duration-300">
        <CardContent className="p-5">
          <CertSection
            title="Professional"
            icon={<Briefcase className="h-5 w-5 text-green-600" />}
            items={professionalCerts}
            colorScheme={{
              bg: "bg-green-50",
              text: "text-green-600",
              border: "border-green-200",
            }}
          />
        </CardContent>
      </Card>
    </div>
  )
}
