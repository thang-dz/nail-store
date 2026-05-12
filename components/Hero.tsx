import { Button } from "./ui/button";
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-[700px] flex flex-col justify-center items-center text-center px-margin-mobile overflow-hidden pt-10">
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-primary-container/20 to-background"></div>
      <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
        <span className="font-label-sm text-primary uppercase tracking-widest mb-4">
          Luxury Nail Care & Spa Experience
        </span>
        <h1 className="font-headline-xl text-headline-xl-mobile text-on-surface mb-stack-md leading-tight">
          Nâng tầm vẻ đẹp đôi tay bạn
        </h1>
        <p className="text-on-surface-variant mb-stack-lg max-w-md">
          Trải nghiệm không gian thư giãn tuyệt đối cùng dịch vụ chăm sóc móng
          chuyên nghiệp tại Luxurry.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 w-full px-4 max-w-md">
          <Link href="#booking">
            <Button className="bg-primary text-on-primary px-8 py-6 rounded-xl font-medium shadow-lg hover:translate-y-[-4px] transition-all duration-300 flex items-center justify-center gap-2">
              <span
                className="material-symbols-outlined"
                data-icon="calendar_month"
              >
                calendar_month
              </span>
              Đặt lịch ngay
            </Button>
          </Link>
          <Button variant="outline" className="border border-secondary text-secondary px-8 py-6 rounded-xl font-medium hover:bg-secondary/5 transition-all duration-300">
            Khám phá dịch vụ
          </Button>
        </div>
      </div>
      <div className="mt-12 w-full max-w-container-max px-4 relative z-10">
        <div className="relative w-full h-[300px] md:h-[500px]">
          <Image
            alt="L'Éclat Nail Spa Interior"
            className="object-cover rounded-[32px] shadow-2xl"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCunOWFVLkbSBZnT57YG1alB1Ap6QlsMVIKJ2rsF_SrJimAtuhDIKCrC5Tt3j0jty5RYPsG7CpmWo14-8mraPYo4_UUMWgXpYWtZbU9k16j5OOs_9rIRqgQXPzDMU-Q8SToO8kSvWxjXCaSb1Q72X_wYYKy_W6atClcl8emfFmY487-YZ53QmBxBYchf7lRjaGVQJg-2Aut1NzC-WhHw8u19EBx4A8yRrGBCR02WqEicTntLwjzOPRf9E9KMUryfuHKR3-hRckqTcU6"
            fill
            priority
          />
        </div>
      </div>
    </section>
  );
}
