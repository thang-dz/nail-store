import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Đặt lịch thành công | L'Éclat Nail Spa",
  robots: {
    index: false,
  },
};

export default function BookingSuccessPage() {
  return (
    <main className="pt-32 pb-24 md:pb-32 px-4 md:px-6">
      <div className="max-w-[800px] mx-auto">
        {/* Success Hero */}
        <div className="text-center mb-16">
          <div className="relative inline-block mb-8">
            <div className="absolute inset-0 bg-primary-container blur-3xl opacity-30 rounded-full"></div>
            <div className="relative w-24 h-24 md:w-32 md:h-32 bg-gradient-to-br from-primary to-primary-fixed-dim rounded-full flex items-center justify-center shadow-xl">
              <span className="material-symbols-outlined text-white text-5xl md:text-6xl font-semibold">
                check_circle
              </span>
            </div>
          </div>
          <h1 className="font-headline-xl text-3xl md:text-5xl text-primary mb-4 font-semibold">
            Đặt lịch thành công
          </h1>
          <p className="text-lg text-on-surface-variant max-w-[600px] mx-auto">
            Cảm ơn quý khách đã tin tưởng lựa chọn L&apos;Éclat Nail Spa. Chúng
            tôi đã nhận được thông tin và rất mong chờ được đón tiếp quý khách.
          </p>
        </div>

        {/* Confirmation Bento Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Ticket-style Receipt */}
          <div className="md:col-span-7 bg-surface-container-lowest rounded-[20px] p-8 shadow-sm border border-outline-variant/30 flex flex-col relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5">
              <span className="material-symbols-outlined text-[120px]">
                content_cut
              </span>
            </div>
            <h2 className="text-2xl font-semibold text-primary mb-8">
              Chi tiết dịch vụ
            </h2>

            <div className="space-y-4 flex-grow">
              <div className="flex justify-between items-center py-2 border-b border-dotted border-outline-variant">
                <span className="text-on-surface-variant text-sm font-medium tracking-wide">
                  DỊCH VỤ
                </span>
                <span className="text-on-surface font-semibold text-right">
                  Signature Gel Manicure & Nail Art
                </span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-dotted border-outline-variant">
                <span className="text-on-surface-variant text-sm font-medium tracking-wide">
                  NGÀY
                </span>
                <span className="text-on-surface font-semibold text-right">
                  Thứ Sáu, 24 Tháng 5, 2026
                </span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-dotted border-outline-variant">
                <span className="text-on-surface-variant text-sm font-medium tracking-wide">
                  GIỜ
                </span>
                <span className="text-on-surface font-semibold text-right">
                  14:30 PM
                </span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-dotted border-outline-variant">
                <span className="text-on-surface-variant text-sm font-medium tracking-wide">
                  NHÂN VIÊN
                </span>
                <span className="text-on-surface font-semibold text-right">
                  Chuyên viên Minh Anh
                </span>
              </div>
            </div>

            <div className="mt-8 p-4 bg-surface-container rounded-xl flex items-start gap-2">
              <span className="material-symbols-outlined text-primary shrink-0">
                info
              </span>
              <p className="text-sm text-on-surface-variant italic">
                Quý khách vui lòng đến trước 10 phút để được tư vấn và chuẩn bị
                tốt nhất.
              </p>
            </div>
          </div>

          {/* Location & Map Sidebar */}
          <div className="md:col-span-5 flex flex-col gap-6">
            <Card className="rounded-[20px] shadow-sm border-outline-variant/30 overflow-hidden border-none bg-surface-container-lowest">
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-4 text-primary">
                  <span className="material-symbols-outlined">location_on</span>
                  <h3 className="text-xl font-medium leading-none">Địa chỉ</h3>
                </div>
                <p className="text-on-surface mb-6">
                  123 Đường Lê Lợi, Phường Bến Thành, Quận 1, TP. Hồ Chí Minh
                </p>
                <div className="w-full aspect-video rounded-xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-500 shadow-inner relative">
                  <Image
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuA512gExPx0kcmEyaq2XkTK9_3QAYtPn0Y12KEbY5xrfNRZeYYgDYUITfvhXwZJsLy1tWi1Mks6zGDSE3k_ujYoC9No1KWUTzfe6sdscBet6reSWAisWHT68vubrc64SRRkg0BysM8SYCDlgYzXhHkLq1NxUwjt1MCKfmbK7eeVh9XJxs51WxpHfVSt-lEnI5PB66TdJ8yEns-bdJaC6GMjXp5BFvITDVJDwzEIQPBqEgylXTlcDmN64j9Ya3X2EXP_BR65WDAbI-n5"
                    alt="Map Location"
                    fill
                    className="object-cover"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <div className="flex flex-col gap-4">
              <Button className="w-full py-6 rounded-xl text-sm shadow-md hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2">
                <span className="material-symbols-outlined icon-fill">
                  directions
                </span>
                Chỉ đường qua Google Maps
              </Button>
              <Link href="/">
                <Button
                  variant="outline"
                  className="w-full py-6 rounded-xl border-secondary text-secondary hover:bg-secondary/5 text-sm transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined">home</span>
                  Về trang chủ
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <div className="mt-16 grid md:grid-cols-2 gap-6 items-center p-8 bg-primary-container/20 rounded-[32px] border border-primary-container">
          <div>
            <h4 className="text-2xl font-medium text-primary mb-2">
              Dành riêng cho bạn
            </h4>
            <p className="text-on-primary-fixed-variant">
              Tham gia danh sách ưu tiên của L&apos;Éclat để nhận thông báo về
              các bộ sưu tập Nail Art mới nhất và ưu đãi đặc quyền.
            </p>
          </div>
          <div className="flex gap-2">
            <Input
              type="email"
              placeholder="Email của bạn..."
              className="flex-grow bg-surface border-none rounded-xl px-4 py-6 focus-visible:ring-primary/20 text-base"
            />
            <Button className="px-8 py-6 rounded-xl hover:opacity-90 transition-opacity">
              Gửi
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}
