"use client"

import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"

export default function HeroSection() {
  return (
    <Card className="overflow-hidden shadow-xl border-0 bg-white/90 backdrop-blur-sm hover:shadow-2xl transition-all duration-500">
      <CardContent className="p-0">
        <div className="flex flex-col md:flex-row items-center p-6 sm:p-7 gap-6 sm:gap-7">
          {/* 프로필 이미지 + 소속 */}
          <div className="flex flex-col items-center shrink-0">
            <div className="relative group mb-3">
              <div className="w-28 h-40 sm:w-36 sm:h-48 relative rounded-lg overflow-hidden border-2 border-gray-200 shadow-lg group-hover:scale-105 transition-transform duration-300">
                <Image
                  src="/profile.png"
                  alt="김예린 프로필 사진"
                  width={144}
                  height={192}
                  className="object-cover"
                  priority
                />
              </div>
            </div>
            <div className="text-center space-y-0.5">
              <p className="text-xs text-gray-400">인하대 정보통신공학과 졸업 (26.8)</p>
            </div>
          </div>

          {/* 텍스트 */}
          <div className="text-center md:text-left flex-1">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent animate-gradient">
              김예린&apos;s Introduction
            </h1>
            <p className="text-base sm:text-lg leading-relaxed">
              <span className="text-gray-700">
                안녕하세요! <span className="font-bold">성장하는 IT 개발자 김예린</span>입니다. 플랫폼 개발·서비스 기획, 프론트엔드를 중점으로 각종 프로젝트 및 해커톤을 진행하였으며 현재 LG U+ 유레카 부트캠프, IBK기업은행 IT인턴을 통해 IT인재로 성장하고 있습니다.
              </span>
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
