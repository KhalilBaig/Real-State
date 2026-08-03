import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Thumbs, Keyboard } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi2";
import LuxImage from "../common/LuxImage";

export default function PropertyGallery({ images, title }) {
  const [thumbsSwiper, setThumbsSwiper] = useState(null);

  return (
    <div>
      <div className="relative">
        <Swiper
          modules={[Navigation, Thumbs, Keyboard]}
          keyboard
          navigation={{ prevEl: ".gal-prev", nextEl: ".gal-next" }}
          thumbs={{ swiper: thumbsSwiper }}
          className="aspect-[16/10] bg-ink"
        >
          {images.map((src, i) => (
            <SwiperSlide key={i}>
              <LuxImage
                src={src}
                alt={`${title} — view ${i + 1}`}
                className="h-full w-full"
                imgClassName="h-full w-full object-cover"
              />
            </SwiperSlide>
          ))}
        </Swiper>
        <button
          className="gal-prev absolute left-4 top-1/2 -translate-y-1/2 z-10 h-11 w-11 flex items-center justify-center bg-stone-100/90 hover:bg-stone-100 text-ink transition-colors"
          aria-label="Previous image"
        >
          <HiChevronLeft size={18} />
        </button>
        <button
          className="gal-next absolute right-4 top-1/2 -translate-y-1/2 z-10 h-11 w-11 flex items-center justify-center bg-stone-100/90 hover:bg-stone-100 text-ink transition-colors"
          aria-label="Next image"
        >
          <HiChevronRight size={18} />
        </button>
      </div>

      <Swiper
        modules={[Thumbs]}
        onSwiper={setThumbsSwiper}
        watchSlidesProgress
        slidesPerView={4.5}
        spaceBetween={12}
        className="mt-3"
        breakpoints={{
          640: { slidesPerView: 5.5 },
        }}
      >
        {images.map((src, i) => (
          <SwiperSlide key={i} className="cursor-pointer">
            {({ isActive }) => (
              <div
                className={`aspect-[4/3] overflow-hidden transition-opacity ${
                  isActive ? "opacity-100 ring-2 ring-brass" : "opacity-60 hover:opacity-90"
                }`}
              >
                <LuxImage
                  src={src}
                  alt={`${title} thumbnail ${i + 1}`}
                  className="h-full w-full"
                  imgClassName="h-full w-full object-cover"
                />
              </div>
            )}
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
