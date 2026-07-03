import React from 'react';

export function ProjectsSection() {
  const projects = [
    {
      title: '자동차 부품 제조업 산업 일자리 전환 데이터 시각화 구축',
      client: '한국고용정보원',
      period: '2025.06 - 2025.12',
      contribution: '80%',
      desc: '고용 데이터 활용 Tableau 시각화 차트 제작 및 활용 컨설팅',
      points: [
        '연간 고용 정보 보고서 차트 제작 프로세스 자동화',
        '고객사 방문 고용 데이터 관리 레이아웃 설계',
        '데이터 정제 및 시각화 시스템 효율화 자동화'
      ]
    },
    {
      title: '빅데이터 플랫폼 기반 분석 서비스 지원 사업',
      client: '한국지능정보사회진흥원',
      period: '2025.03 - 2025.11',
      contribution: '70%',
      desc: '데이터 분석 컨설팅 및 데이터 중심 서비스 구축',
      points: [
        '수요 기업 2개 대상 데이터 분석 컨설팅 및 서비스 개발',
        '데이터 활용 니즈 인터뷰 및 기획 요구사항 도출',
        '매출 데이터 통계 분석, NLP 수행 및 뉴스 API 활용 서비스 개발'
      ]
    },
    {
      title: '소방 공무원 안전을 위한 데이터 분석 도구 구축',
      client: '국립소방연구원',
      period: '2025.06 - 2025.10',
      contribution: '60%',
      desc: '소방 데이터 대시보드 서비스 개발',
      points: [
        '내부 사고 데이터 활용 니즈 파악 및 사업 제안',
        '어드민/업로드 시스템 기획 요구사항 파악 및 기획안 도출',
        '전 과정 총괄 및 내/외부 이해관계자 커뮤니케이션 조율'
      ]
    },
    {
      title: '이커머스 데이터 기반 KPI 모니터링 대시보드 구축',
      client: '딤커뮤니케이션 (코카콜라)',
      period: '2025.08 - 2025.11',
      contribution: '60%',
      desc: '음료 판매 실적 데이터 활용 Tableau 대시보드 개발',
      points: [
        '의사결정 지원을 위한 이커머스 KPI 모니터링 Tableau 대시보드 개발',
        '대시보드 구축 요건 정의 및 데이터 레이아웃 설계',
        '고객사 현장 방문을 통한 데이터 관리 레이아웃 설계 지원'
      ]
    },
    {
      title: '공장 수처리 시설 데이터 기반 시각화 개발 및 인포그래픽 제작',
      client: '포항산업과학연구원',
      period: '2025.09 - 2025.11',
      contribution: '60%',
      desc: '공장 수처리 시설별 유량 흐름 가시화를 위한 Sankey diagram 개발',
      points: [
        '유입/유출 유량을 Sankey Diagram으로 시각화하여 용수 재이용 판단 환경 구축',
        '유량 흐름 및 공정 단계를 고려한 데이터 레이아웃 설계',
        '커뮤니케이션 총괄 및 인포그래픽 완성까지 전 과정 관리'
      ]
    },
    {
      title: 'AI 기반 고객 통합데이터 분석 POC 플랫폼 구축',
      client: 'CJ',
      period: '2025.06 - 2025.10',
      contribution: '40%',
      desc: 'AI 기반 고객 세그먼트 자동 분석 및 리포팅 서비스 개발 제안',
      points: [
        'AI 기술/고객 데이터 활용 마케팅 고객 세그먼트 자동 분류 시스템 제안',
        '상용 AI 솔루션 기술 환경, UI/UX 분석 및 디자인팀 협업'
      ]
    }
  ];

  return (
    <section id="projects" className="py-24 bg-canvas-dark text-text-dark-bg px-4">
      <div className="max-w-[980px] mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-[40px] font-semibold leading-[1.10] font-display mb-4 text-white">Projects</h2>
          <p className="text-[21px] font-normal leading-[1.19] tracking-[0.231px] text-white/80">
            데이터 분석 및 시각화를 통해 도출한 비즈니스 인사이트
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div key={idx} className="bg-surface-dark rounded-card p-7 transition-transform hover:-translate-y-1">
              <div className="flex justify-between items-start mb-4">
                <span className="text-apple-blue font-semibold text-[14px]">{project.client}</span>
                <span className="text-white/60 text-[12px]">{project.period}</span>
              </div>
              <h3 className="text-[21px] font-bold leading-[1.19] tracking-[0.231px] font-display mb-2 text-white">
                {project.title}
              </h3>
              <p className="text-[14px] text-white/80 mb-6 font-normal leading-[1.29]">
                {project.desc} (기여도: {project.contribution})
              </p>
              <ul className="space-y-3">
                {project.points.map((point, pIdx) => (
                  <li key={pIdx} className="text-[14px] leading-[1.43] text-white/70 flex items-start">
                    <span className="mr-2 mt-1 text-apple-blue opacity-80 text-[10px]">●</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
