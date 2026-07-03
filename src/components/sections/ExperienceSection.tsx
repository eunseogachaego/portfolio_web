import React from 'react';
import { Card } from '@/components/ui/Card';

export function ExperienceSection() {
  return (
    <section id="experience" className="py-24 bg-canvas-light text-text-light-bg px-4">
      <div className="max-w-[980px] mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-[40px] font-semibold leading-[1.10] font-display mb-4">Experience</h2>
          <p className="text-[21px] font-normal leading-[1.19] tracking-[0.231px] text-text-secondary">
            IT 사업 기획 및 영업, 데이터 시각화 프로젝트 리딩
          </p>
        </div>
        
        <Card theme="light" className="relative">
          <div className="flex flex-col md:flex-row gap-8">
            <div className="md:w-1/3 border-b md:border-b-0 md:border-r border-black/10 pb-6 md:pb-0 md:pr-6">
              <h3 className="text-[28px] font-normal leading-[1.14] font-display mb-2">주식회사 뉴스젤리</h3>
              <p className="text-apple-blue font-semibold text-[17px] mb-2">사업 전략 / 매니저</p>
              <p className="text-text-secondary text-[14px]">2025.01 - 2026.03</p>
            </div>
            
            <div className="md:w-2/3">
              <h4 className="text-[21px] font-semibold leading-[1.19] font-display mb-4">
                주요 역할 및 성과
              </h4>
              <ul className="space-y-4 text-[17px] leading-[1.47] text-text-secondary">
                <li className="flex items-start">
                  <span className="mr-3 mt-[6px] w-[6px] h-[6px] rounded-full bg-apple-blue shrink-0"></span>
                  <span>제조·물류·공공 등 다양한 산업군 대상 데이터 중심 SI 구축 사업 영업 및 맞춤형 컨설팅 수행</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 mt-[6px] w-[6px] h-[6px] rounded-full bg-apple-blue shrink-0"></span>
                  <span>고객사 초기 요구사항과 기획·기술적 요건을 분석하여 니즈에 최적화된 제안 구조 설계</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 mt-[6px] w-[6px] h-[6px] rounded-full bg-apple-blue shrink-0"></span>
                  <span>2025년 현대오토에버, 현대트랜시스, 한국문화관광연구원 등 총 10억 원 규모 사업 수주</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 mt-[6px] w-[6px] h-[6px] rounded-full bg-apple-blue shrink-0"></span>
                  <span>데이터 시각화 솔루션 Tableau를 활용한 대시보드 기획 및 컨설팅 총괄</span>
                </li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
