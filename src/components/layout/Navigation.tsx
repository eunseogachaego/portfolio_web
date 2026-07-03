'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 h-[44px] flex items-center justify-center transition-all duration-300 ${isScrolled ? 'bg-[rgba(250,250,252,0.8)] backdrop-blur-[20px] backdrop-saturate-[180%]' : 'bg-transparent'}`}>
      <div className="w-full max-w-[980px] px-4 mx-auto flex items-center justify-between lg:justify-center lg:gap-12 text-[12px] font-normal text-black/80">
        <Link href="#" className="font-semibold text-black hover:text-black">
          Hong Eunseo
        </Link>
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link key={link.name} href={link.href} className="hover:text-black transition-colors">
              {link.name}
            </Link>
          ))}
        </div>
        {/* Mobile menu could be added here */}
      </div>
    </nav>
  );
}
