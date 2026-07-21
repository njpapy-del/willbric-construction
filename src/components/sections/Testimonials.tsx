"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { Quote, Star, UserRound } from "lucide-react";
import { TESTIMONIALS } from "@/data/testimonials";
import { SectionHeading } from "@/components/ui/SectionHeading";

import "swiper/css";
import "swiper/css/pagination";

export function Testimonials() {
  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="container-wb">
        <SectionHeading
          align="center"
          kicker="Témoignages"
          title="Ce que nos clients disent de nous"
          description="La confiance de nos clients, au Cameroun comme à l'international, est notre meilleure référence."
        />

        <div className="mt-16">
          <Swiper
            modules={[Autoplay, Pagination]}
            slidesPerView={1}
            spaceBetween={28}
            loop
            autoplay={{ delay: 5500, disableOnInteraction: false }}
            pagination={{ clickable: true, el: ".testimonials-pagination" }}
            breakpoints={{ 1024: { slidesPerView: 2 } }}
            className="!pb-4"
          >
            {TESTIMONIALS.map((testimonial) => (
              <SwiperSlide key={testimonial.name}>
                <div className="flex h-full flex-col gap-6 rounded-2xl border border-navy-900/8 bg-mist-50 p-8 lg:p-10">
                  <Quote className="text-gold-500" size={32} strokeWidth={1.5} />
                  <p className="flex-1 text-base leading-relaxed text-navy-800">{testimonial.quote}</p>
                  <div className="flex items-center gap-1 text-gold-500">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
                    ))}
                  </div>
                  <div className="flex items-center gap-3 border-t border-navy-900/8 pt-5">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-navy-950 text-gold-400">
                      <UserRound size={20} />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-navy-950">{testimonial.name}</p>
                      <p className="text-xs text-navy-600">
                        {testimonial.role} — {testimonial.location}
                      </p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="testimonials-pagination mt-8 flex justify-center gap-2 [&_.swiper-pagination-bullet]:h-2 [&_.swiper-pagination-bullet]:w-2 [&_.swiper-pagination-bullet]:rounded-full [&_.swiper-pagination-bullet]:bg-navy-900/20 [&_.swiper-pagination-bullet-active]:bg-gold-500 [&_.swiper-pagination-bullet-active]:w-6 [&_.swiper-pagination-bullet]:transition-all" />
        </div>
      </div>
    </section>
  );
}
