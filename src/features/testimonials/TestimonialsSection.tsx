import TestimonialCard from "./TestimonialCard";
import { testimonials } from "./testimonials.data";

export default function TestimonialsSection() {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="min-h-dvh bg-[#080808] px-5 pb-20 pt-[63px] sm:px-8 md:pt-[73px] lg:min-h-[804px]"
      data-node-id="207:232"
    >
      <div className="mx-auto max-w-[920px]">
        <header className="mx-auto max-w-[570px] text-center">
          <h1
            id="testimonials-heading"
            className="font-['Raleway:ExtraBold'] text-[34px] font-extrabold leading-normal text-white"
          >
            Testimonials
          </h1>
          <p className="mt-[5px] font-['IBM_Plex_Mono:Regular'] text-[14px] leading-[24px] tracking-[0.14px] text-[#9c9c9c]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </header>

        <div className="mt-[66px] grid grid-cols-1 gap-x-[30px] gap-y-[50px] md:grid-cols-2 md:gap-y-[62px]">
          {testimonials.map((testimonial) => (
            <TestimonialCard
              key={testimonial.id}
              testimonial={testimonial}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
