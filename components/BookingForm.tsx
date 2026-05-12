"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { useRouter } from "next/navigation";

export default function BookingForm() {
  const router = useRouter();
  return (
    <section className="py-section-gap-mobile md:py-section-gap-desktop px-gutter" id="booking">
      <div className="max-w-3xl mx-auto bg-white rounded-[32px] shadow-2xl overflow-hidden border border-primary-container/20">
        <div className="bg-primary p-8 text-on-primary text-center">
          <h3 className="font-headline-lg text-headline-lg-mobile mb-2">Đặt lịch hẹn</h3>
          <p className="opacity-90">Giữ chỗ trước để được phục vụ tốt nhất.</p>
        </div>
        <form className="p-8 space-y-6" onSubmit={(e) => { e.preventDefault(); router.push('/booking/success'); }}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="name" className="font-medium text-sm text-on-surface-variant">Họ và tên</label>
              <Input id="name" className="bg-background border-none rounded-xl py-6 px-6 focus-visible:ring-2 focus-visible:ring-secondary/50 transition-all text-base" placeholder="Nhập tên của bạn" type="text" />
            </div>
            <div className="space-y-2">
              <label htmlFor="phone" className="font-medium text-sm text-on-surface-variant">Số điện thoại</label>
              <Input id="phone" className="bg-background border-none rounded-xl py-6 px-6 focus-visible:ring-2 focus-visible:ring-secondary/50 transition-all text-base" placeholder="Nhập số điện thoại" type="tel" />
            </div>
            <div className="space-y-2">
              <label htmlFor="service" className="font-medium text-sm text-on-surface-variant">Dịch vụ quan tâm</label>
              <Select>
                <SelectTrigger id="service" className="bg-background border-none rounded-xl py-6 px-6 focus:ring-2 focus:ring-secondary/50 transition-all text-base">
                  <SelectValue placeholder="Chọn dịch vụ" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="gel">Sơn Gel màu</SelectItem>
                  <SelectItem value="pedicure">Pedicure Spa</SelectItem>
                  <SelectItem value="nail-art">Nail Art Design</SelectItem>
                  <SelectItem value="combo">Combo Chăm sóc toàn diện</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label htmlFor="datetime" className="font-medium text-sm text-on-surface-variant">Ngày & Giờ</label>
              <Input id="datetime" className="bg-background border-none rounded-xl py-6 px-6 focus-visible:ring-2 focus-visible:ring-secondary/50 transition-all text-base" type="datetime-local" />
            </div>
          </div>
          <Button className="w-full bg-primary text-on-primary py-7 rounded-2xl font-bold text-lg shadow-xl shadow-primary/20 hover:bg-primary/90 hover:scale-[1.02] active:scale-95 transition-all" type="submit">
            Xác nhận đặt lịch
          </Button>
        </form>
      </div>
    </section>
  );
}
