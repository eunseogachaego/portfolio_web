import React from 'react';
import { Button } from '@/components/ui/Button';

export function ContactSection() {
  return (
    <section id="contact" className="py-32 bg-canvas-dark text-text-dark-bg px-4 text-center border-t border-white/10">
      <div className="max-w-[980px] mx-auto flex flex-col items-center">
        <h2 className="text-[40px] md:text-[56px] font-semibold leading-[1.07] tracking-[-0.28px] font-display mb-6 text-white">
          Let's work together.
        </h2>
        <p className="text-[21px] font-normal leading-[1.19] tracking-[0.231px] text-white/80 mb-12 max-w-2xl">
          데이터 시각화와 AI 기반 서비스 구축에 대한 고민이 있으시다면 언제든 연락주세요.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 mb-16">
          <a href="mailto:salient019@naver.com">
            <Button variant="primary" className="w-full sm:w-auto">
              이메일 보내기
            </Button>
          </a>
          <a href="tel:01028816779">
            <Button variant="neutral" className="w-full sm:w-auto text-black bg-white hover:bg-gray-200">
              전화 걸기
            </Button>
          </a>
        </div>
        
        <div className="flex gap-8 text-[17px] text-white/60 font-normal">
          <a href="mailto:salient019@naver.com" className="hover:text-white transition-colors">salient019@naver.com</a>
          <span className="hidden sm:inline">|</span>
          <a href="tel:01028816779" className="hover:text-white transition-colors">010-2881-6779</a>
        </div>
      </div>
    </section>
  );
}
