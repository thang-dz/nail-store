import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-surface-container-low border-t border-outline-variant/30 pt-16 pb-24 md:pb-8">
      <div className="max-w-container-max mx-auto px-gutter grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        <div className="space-y-6">
          <h4 className="font-headline-md text-secondary text-2xl font-bold">
            Luxurry Nail Spa
          </h4>
          <p className="text-on-surface-variant text-sm">
            Nâng tầm vẻ đẹp đôi tay bạn với dịch vụ chăm sóc móng chuẩn 5 sao.
            Không gian sang trọng, phục vụ tận tâm.
          </p>
          <div className="flex gap-4">
            <a
              className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary"
              href="#"
              aria-label="Facebook"
            >
              <span className="material-symbols-outlined" data-icon="facebook">
                social_leaderboard
              </span>
            </a>
            <a
              className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary"
              href="#"
              aria-label="Instagram"
            >
              <span className="material-symbols-outlined" data-icon="share">
                share
              </span>
            </a>
          </div>
        </div>
        <div className="space-y-4">
          <h5 className="font-bold text-on-surface uppercase text-sm tracking-wider">
            Liên kết
          </h5>
          <ul className="space-y-2 text-on-surface-variant text-sm">
            <li>
              <Link className="hover:text-primary transition-colors" href="/services">
                Dịch vụ
              </Link>
            </li>
            <li>
              <Link className="hover:text-primary transition-colors" href="/services">
                Bảng giá
              </Link>
            </li>
            <li>
              <Link className="hover:text-primary transition-colors" href="/#gallery">
                Bộ sưu tập
              </Link>
            </li>
            <li>
              <Link className="hover:text-primary transition-colors" href="/#booking">
                Liên hệ
              </Link>
            </li>
          </ul>
        </div>
        <div className="space-y-4">
          <h5 className="font-bold text-on-surface uppercase text-sm tracking-wider">
            Thông tin
          </h5>
          <ul className="space-y-3 text-on-surface-variant text-sm">
            <li className="flex gap-2">
              <span
                className="material-symbols-outlined text-secondary text-lg"
                data-icon="location_on"
              >
                location_on
              </span>
              <span>123 Đường Tên Lửa, Quận Bình Tân, TP. Hồ Chí Minh</span>
            </li>
            <li className="flex gap-2">
              <span
                className="material-symbols-outlined text-secondary text-lg"
                data-icon="schedule"
              >
                schedule
              </span>
              <span>9:00 - 20:00 (Thứ 2 - Chủ Nhật)</span>
            </li>
            <li className="flex gap-2">
              <span
                className="material-symbols-outlined text-secondary text-lg"
                data-icon="call"
              >
                call
              </span>
              <span>Hotline/Zalo: 0901 234 567</span>
            </li>
          </ul>
        </div>
        <div className="rounded-2xl overflow-hidden h-40 shadow-inner bg-surface-variant relative">
          {/* Google Map Placeholder */}
          <Image
            alt="Bản đồ vị trí"
            className="object-cover grayscale opacity-50"
            fill
            sizes="(max-width: 768px) 100vw, 25vw"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC_tzwQGk8Qir_-SI7fTrNARLdXXti2fP0_3kqOCti5BvlwqwLA3vNTh9M5SLd_JbkPUxfDkiIWHYHMmUF53e6sSkx9GtsgbKYbGvHFRxafZA8x2flcIa7Zg4r6qO4AOv2uCb_EcH3PP0eojVxYeiM1N6rFPQbCO4o87YqmKxgqGpjC7YV6nQO0bIHwxhtDUHB9kaaqvSshuUY1Jyb_cG2vJviPQg6ULP1UR2m6dKVuLqb0iuH2Uz7wmS8-iU9a61dysTyf6bMa_WmL"
          />
        </div>
      </div>
      <div className="max-w-container-max mx-auto px-gutter text-center text-xs text-on-surface-variant border-t border-outline-variant/10 pt-8">
        © 2024 Luxurry Nail Spa. Nâng tầm vẻ đẹp đôi tay bạn.
      </div>
    </footer>
  );
}
