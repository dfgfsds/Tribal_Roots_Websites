"use client";
import React, { useRef, useState } from "react";
import ProductVideoModal from "./ProductVideoModal";

const videoList = [
  {
    title: "Kutharaivalli Masala Crisps 50g",
    file: "/videos/KUTHRAVALI CHIPS SHORTS .mp4",
    price: 79,
    originalPrice: 88,
    thumbnail: "https://ecomapi.ftdigitalsolutions.org/media/Kuthiraivalli_masala_crisps1(1)_76172175.jpg",
    id: 13059,
    description: 'Kutharaivalli Masala Crisps,'
  },
  {
    title: "White Solam Jaggery Cookies 90g",
    file: "/videos/biscuit-1.mp4",
    price: 53,
    originalPrice: 59,
    thumbnail: "https://ecomapi.ftdigitalsolutions.org/media/White_solam_cookies1(1)_96119315.jpg",
    id: 13060,
    description: 'The cookies are sweetened with steam jaggery, which is a natural, unrefined sugar. It offers a rich, deep aboutness and is considered a healthier alternative to refined sugar, providing more nutrients like iron, magnesium, and potassium. The texture of white solan jaggery cookies is typically soft and chewy. The Jaggery adds a moist quality to the cookies, giving them a molt-in-your-mouth feet.'
  },
  {
    title: "Millet Choco Drizzie Museli 200g",
    file: "/videos/la athulayam museli shorts (1).mp4",
    price: 227,
    originalPrice: 252,
    thumbnail: "https://ecomapi.ftdigitalsolutions.org/media/Millet_choco_museli_1(1)_98342405.jpg",
    id: 13066,
    description: 'Millet Chace Derizzio Muesli is a healthy and balanced breakfast option, packed with whole grains like millet, providing a good source of fiber and essential nutrients. It features a delightful chocolate Derizzio that adds a sweet, indulgent flavor while still maintaining a wholesome, nutritious profile'
  },
  {
    title: "Samai Jaggery Cookies 90g",
    file: "/videos/la athulayam samai chocos shorts.mp4",
    price: 53,
    originalPrice: 59,
    thumbnail: "https://ecomapi.ftdigitalsolutions.org/media/Samai_cookies1(1)_26796062.jpg",
    id: 13057,
    description: 'Made with Samai (also known as littio millet), those cooklos are a nutritious aftornative to regular flour-based cookies. Samai in rich in fiber. vitamins, and minorals, making those cookios a healthior cholce. Instead of refined sugar, those cookios aro naturally sweetoned with Jaggery, which is a healthior, unrefined sugar option. Jaggery adda a rich, molasses-liko flavor to the cockios and offers additional health bonofits, such as aiding digestion and providing antioxidants'
  },
  {
    title: "Samai Tomato Crisps 50g",
    file: "/videos/samai tomato crisps (1).mp4",
    price: 79,
    originalPrice: 88,
    thumbnail: "https://ecomapi.ftdigitalsolutions.org/media/Samai_tomato_crisps1(1)_10841942.jpg",
    id: 13058,
    description: 'Made with Samai (also known as littio millet), Samai Tomato Crisps,Samai Tomato'
  },

  {
    title: "Kutharaivalli Masala Crisps 50g",
    file: "/videos/KUTHRAVALI CHIPS SHORTS .mp4",
    price: 79,
    originalPrice: 88,
    thumbnail: "https://ecomapi.ftdigitalsolutions.org/media/Kuthiraivalli_masala_crisps1(1)_76172175.jpg",
    id: 13059,
    description: 'Kutharaivalli Masala Crisps,'
  },
  {
    title: "White Solam Jaggery Cookies 90g",
    file: "/videos/biscuit-1.mp4",
    price: 53,
    originalPrice: 59,
    thumbnail: "https://ecomapi.ftdigitalsolutions.org/media/White_solam_cookies1(1)_96119315.jpg",
    id: 13060,
    description: 'The cookies are sweetened with steam jaggery, which is a natural, unrefined sugar. It offers a rich, deep aboutness and is considered a healthier alternative to refined sugar, providing more nutrients like iron, magnesium, and potassium. The texture of white solan jaggery cookies is typically soft and chewy. The Jaggery adds a moist quality to the cookies, giving them a molt-in-your-mouth feet.'
  },
  {
    title: "Samai Jaggery Cookies 90g",
    file: "/videos/la athulayam samai chocos shorts.mp4",
    price: 53,
    originalPrice: 59,
    thumbnail: "https://ecomapi.ftdigitalsolutions.org/media/Samai_cookies1(1)_26796062.jpg",
    id: 13057,
    description: 'Made with Samai (also known as littio millet), those cooklos are a nutritious aftornative to regular flour-based cookies. Samai in rich in fiber. vitamins, and minorals, making those cookios a healthior cholce. Instead of refined sugar, those cookios aro naturally sweetoned with Jaggery, which is a healthior, unrefined sugar option. Jaggery adda a rich, molasses-liko flavor to the cockios and offers additional health bonofits, such as aiding digestion and providing antioxidants'
  },
  {
    title: "Samai Tomato Crisps 50g",
    file: "/videos/samai tomato crisps (1).mp4",
    price: 79,
    originalPrice: 88,
    thumbnail: "https://ecomapi.ftdigitalsolutions.org/media/Samai_tomato_crisps1(1)_10841942.jpg",
    id: 13058,
    description: 'Made with Samai (also known as littio millet), Samai Tomato Crisps,Samai Tomato'
  },

];


export default function VideoSection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const handleMouseDown = (e: React.MouseEvent) => {
    const slider = scrollRef.current;
    if (!slider) return;
    setIsDragging(true);
    setStartX(e.pageX - slider.offsetLeft);
    setScrollLeft(slider.scrollLeft);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 1.5;
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  const stopDragging = () => setIsDragging(false);

  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold text-center mb-4">Shop By Videos</h2>

      <div
        ref={scrollRef}
        className="flex overflow-x-auto gap-4 pb-4 cursor-grab active:cursor-grabbing scrollbar-hidden"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={stopDragging}
        onMouseLeave={stopDragging}
      >
        {videoList.map((video:any, index) => (
          <div
            key={index}
            className="relative min-w-[220px] rounded-lg shadow-md overflow-hidden"
            onClick={() => setSelectedIndex(index)}
          >
            <video
              src={video.file}
              className="w-full h-[350px] object-cover"
              autoPlay
              muted
              loop
              playsInline
            />
            <div className="absolute bottom-0 left-0 w-full bg-black bg-opacity-60 text-white p-2 text-sm">
              <p className="font-semibold">{video.title}</p>
              <div className="flex items-center gap-2">
                <span>₹{video.price}</span>
                {video?.price === video?.originalPrice || video?.originalPrice === 0 || video?.originalPrice === '' ?
                  ('') : (
                    <>
                      <span className="line-through text-gray-300 text-xs">
                        ₹{video.originalPrice}
                      </span>

                    </>
                  )}



              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedIndex !== null && (
        <ProductVideoModal
          videoList={videoList}
          initialIndex={selectedIndex}
          onClose={() => setSelectedIndex(null)}
        />
      )}
    </div>
  );
}