import React from 'react';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

export function HeroSection() {
  return (
    <section id="hero" className="min-h-screen bg-canvas-dark text-text-dark-bg flex flex-col justify-center items-center text-center px-4">
      <div className="max-w-[980px] w-full flex flex-col items-center">
        <h2 className="text-[21px] md:text-[28px] font-normal leading-[1.19] tracking-[0.231px] mb-4 text-white/80">
          홍은서 | AX 컨설턴트
        </h2>
        <h1 className="text-[40px] md:text-[56px] font-semibold leading-[1.07] tracking-[-0.28px] font-display max-w-4xl mb-12 text-white">
          이해와 공감으로 고객의 마음을 움직이는 AX 컨설턴트
        </h1>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="#projects">
            <Button variant="primary">프로젝트 보기</Button>
          </Link>
          <Link href="#contact">
            <Button variant="outline" className="text-white border-white hover:text-white">연락하기</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
