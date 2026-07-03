import React from 'react';
import { Card } from '@/components/ui/Card';

export function AboutSection() {
  const keywords = ['AI 프로젝트 관리', '제안', '컨설팅', '데이터 기반 서비스 구축'];

  return (
    <section id="about" className="py-24 bg-canvas-light text-text-light-bg px-4">
      <div className="max-w-[980px] mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-[40px] font-semibold leading-[1.10] font-display mb-4">About Me</h2>
          <p className="text-[21px] font-normal leading-[1.19] tracking-[0.231px] text-text-secondary">
            데이터와 AI 기술을 활용하여 비즈니스 문제를 해결하고 새로운 가치를 창출합니다.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card theme="light">
            <h3 className="text-[28px] font-normal leading-[1.14] tracking-[0.196px] font-display mb-6">Profile</h3>
            <div className="space-y-4 text-[17px] leading-[1.47]">
              <div className="flex justify-between border-b border-black/10 pb-4">
                <span className="font-semibold">이름</span>
                <span>홍은서</span>
              </div>
              <div className="flex justify-between border-b border-black/10 pb-4">
                <span className="font-semibold">직무</span>
                <span>AX 컨설턴트</span>
              </div>
              <div className="flex justify-between border-b border-black/10 pb-4">
                <span className="font-semibold">이메일</span>
                <span>salient019@naver.com</span>
              </div>
            </div>
          </Card>
          
          <Card theme="light">
            <h3 className="text-[28px] font-normal leading-[1.14] tracking-[0.196px] font-display mb-6">Core Competencies</h3>
            <div className="flex flex-wrap gap-3">
              {keywords.map((keyword, idx) => (
                <span key={idx} className="bg-white border border-black/10 px-4 py-2 rounded-full text-[14px] font-normal text-text-secondary">
                  {keyword}
                </span>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
