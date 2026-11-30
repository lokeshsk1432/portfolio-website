import type { Testimonial } from "./testimonials.data";

type TestimonialCardProps = {
  testimonial: Testimonial;
};

export default function TestimonialCard({
  testimonial,
}: TestimonialCardProps) {
  return (
    <article className="relative flex min-h-[212px] flex-col rounded-[6px] border border-[#484848] px-[23px] pb-[22px] pt-[24px] sm:px-[30px] sm:pt-[24px]">
      <span
        aria-hidden="true"
        className="absolute -top-[27px] left-[10px] font-['Raleway:Regular'] text-[100px] leading-none tracking-[1px] text-white"
      >
        “
      </span>

      <p className="max-w-[385px] font-['IBM_Plex_Mono:Regular'] text-[14px] leading-[24px] tracking-[0.14px] text-[#9c9c9c]">
        {testimonial.quote}
      </p>

      <div className="mt-auto flex items-center gap-5">
        <img
          alt=""
          className="size-[50px] shrink-0 object-cover"
          src={testimonial.portrait}
          style={{
            maskImage: `url("${testimonial.mask}")`,
            maskPosition: "center",
            maskRepeat: "no-repeat",
            maskSize: "50px 50px",
            objectPosition: testimonial.portraitPosition,
          }}
        />
        <p className="font-['Raleway:Bold'] text-[18px] font-bold leading-normal text-white">
          {testimonial.clientName}
        </p>
      </div>
    </article>
  );
}
