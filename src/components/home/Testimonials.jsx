import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { PiQuotesFill } from "react-icons/pi";
import { testimonials } from "../../data/content";
import SectionHeading from "../common/SectionHeading";

export default function Testimonials() {
  return (
    <section className="py-28 md:py-36 bg-stone">
      <div className="container-lux">
        <SectionHeading
          eyebrow="Client Record"
          title="What closing feels like"
          align="center"
        />

        <div className="mt-16 max-w-3xl mx-auto">
          <Swiper
            modules={[Autoplay, Pagination]}
            autoplay={{ delay: 5500, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            spaceBetween={40}
            slidesPerView={1}
            className="pb-14"
          >
            {testimonials.map((t) => (
              <SwiperSlide key={t.id}>
                <div className="text-center px-4">
                  <PiQuotesFill className="mx-auto text-brass text-3xl mb-6" />
                  <p className="font-display text-balance text-[clamp(1.3rem,2.4vw,1.9rem)] leading-snug text-ink">
                    "{t.quote}"
                  </p>
                  <p className="mt-7 font-mono text-[11px] uppercase tracking-widest2 text-charcoal/50">
                    {t.name} &middot; {t.context}
                  </p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
