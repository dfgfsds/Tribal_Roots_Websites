'use client';
import Banner1 from '../../public/img/banner1.webp';
import Banner2 from '../../public/img/banner2.webp';
import BannerMobile from "../../public/img/banner1mo.jpg"

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';


// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const [activeProductIndex, setActiveProductIndex] = useState(0);
  // Refs for images to animate
  const img1Ref = useRef(null);
  const img2Ref = useRef(null);
  const img3Ref = useRef(null);
  const img5Ref = useRef(null);
  const img7Ref = useRef(null);
  const imgLogo = useRef(null);

  useEffect(() => {
    const scrollTop = window.scrollY || window.pageYOffset;
    const docHeight = document.body.scrollHeight - window.innerHeight;
    const scrollProgress = docHeight > 0 ? scrollTop / docHeight : 0;

    const images = [
      { ref: img1Ref, x: -150, y: 200, scale: 1.5, rotate: 15, delay: 0 },
      { ref: img2Ref, x: 150, y: 200, scale: 1.5, rotate: -10, delay: 0.2 },
      { ref: img3Ref, x: 125, y: -175, scale: 1.5, rotate: 5, delay: 0.4 },
      { ref: img5Ref, x: -100, y: -200, scale: 1.2, rotate: 0, delay: 0.5 },
      { ref: img7Ref, x: 0, y: -200, scale: 1.5, rotate: 5, delay: 0.5 },
      { ref: imgLogo, x: 0, y: -100, scale: 1.2, rotate: 5, delay: 0.5 },
    ];

    // 👉 Apply initial transforms based on scroll
    images.forEach(({ ref, x, y, scale, rotate }) => {
      gsap.set(ref.current, {
        x: x * scrollProgress,
        y: y * scrollProgress,
        scale: 1 + (scale - 1) * scrollProgress,
        rotate: rotate * scrollProgress,
      });
    });

    // 🔁 Normal animation on scroll
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '.hero-container',
        start: 'top 80%',
        end: 'bottom 20%',
        scrub: 1,
      },
    });

    images.forEach(({ ref, x, y, scale, rotate, delay }) => {
      tl.to(
        ref.current,
        {
          x,
          y,
          scale,
          rotate,
          ease: 'power2.inOut',
          duration: 1.5,
        },
        delay
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
      tl.kill();
    };
  }, []);
  const handleProductChange = (index: number) => {
    setActiveProductIndex(index);
  };

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreen = () => setIsMobile(window.innerWidth <= 768);
    checkScreen(); // initial check
    window.addEventListener('resize', checkScreen);
    return () => window.removeEventListener('resize', checkScreen);
  }, []);

  const bannerImages = [
    {
      id: 1,
      url: isMobile ? BannerMobile : Banner1,
      link: "#"
    },
    {
      id: 2,
      url: isMobile ? BannerMobile : Banner2,
      link: "#"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((current) => (current + 1) % bannerImages.length);
  };

  const prevSlide = () => {
    setCurrentIndex((current) => (current - 1 + bannerImages.length) % bannerImages.length);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <div className="relative h-[70vh] md:h-[60vh] overflow-hidden">

        {/* <div className="relative  h-[700px] md:h-[400px]  overflow-hidden"> */}
        {bannerImages?.map((banner, index) => {
          if (index !== currentIndex) return null;
          return (
            <Link
              key={banner.id}
              href={banner.link}
              className="absolute inset-0 transition-opacity duration-1000 opacity-100 animate-zoomOutFast"
            >
              <div
                className="absolute inset-0 bg-cover w-full bg-center cursor-pointer"
                style={{
                  backgroundImage: `url(${banner.url?.src || banner.url})`,
                }}
              >
                {/* <div className="absolute inset-0 bg-black bg-opacity-20" /> */}
              </div>
            </Link>
          );
        })}

        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
        >
          <ChevronLeft className="h-6 w-6 text-white" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
        >
          <ChevronRight className="h-6 w-6 text-white" />
        </button>

      </div>
    </>
  );
}