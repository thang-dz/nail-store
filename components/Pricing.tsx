import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Pricing() {
  return (
    <section className="py-section-gap-mobile md:py-section-gap-desktop px-gutter max-w-container-max mx-auto">
      <div className="text-center mb-12">
        <h3 className="font-headline-lg text-headline-lg-mobile mb-4">Bảng giá dịch vụ</h3>
        <p className="text-on-surface-variant">Minh bạch và xứng tầm chất lượng.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Price Card 1 */}
        <Card className="bg-surface border-outline-variant/30 rounded-3xl flex flex-col shadow-none">
          <CardHeader className="items-center pb-2">
            <span className="text-on-surface-variant font-label-sm uppercase mb-2">Cơ bản</span>
            <CardTitle className="text-headline-md font-semibold text-on-surface text-xl">Basic Care</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center flex-1">
            <div className="text-primary font-bold text-3xl mb-8">99.000đ</div>
            <ul className="w-full space-y-4 text-on-surface-variant text-sm">
              <li className="flex items-center gap-2 border-b border-dotted border-secondary pb-2">
                <span>Cắt da & Dũa form</span>
                <span className="ml-auto">Bao gồm</span>
              </li>
              <li className="flex items-center gap-2 border-b border-dotted border-secondary pb-2">
                <span>Sơn dưỡng móng</span>
                <span className="ml-auto">Bao gồm</span>
              </li>
              <li className="flex items-center gap-2 border-b border-dotted border-secondary pb-2 opacity-40">
                <span>Sơn Gel màu</span>
                <span className="ml-auto">+ 100k</span>
              </li>
            </ul>
          </CardContent>
          <CardFooter>
            <Button variant="outline" className="w-full py-6 rounded-xl border-secondary text-secondary font-medium">Chọn gói</Button>
          </CardFooter>
        </Card>

        {/* Price Card 2 (Best Seller) */}
        <Card className="bg-white border-2 border-primary-container rounded-3xl flex flex-col shadow-[0px_20px_40px_rgba(121,84,101,0.12)] relative md:scale-105 z-10">
          <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-on-primary px-4 py-1 rounded-full text-xs font-bold hover:bg-primary">
            Bán chạy nhất
          </Badge>
          <CardHeader className="items-center pb-2 pt-8">
            <span className="text-on-surface-variant font-label-sm uppercase mb-2">Phổ biến</span>
            <CardTitle className="text-headline-md font-semibold text-on-surface text-xl">Gel Nail Spa</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center flex-1">
            <div className="text-primary font-bold text-3xl mb-8">199.000đ</div>
            <ul className="w-full space-y-4 text-on-surface-variant text-sm">
              <li className="flex items-center gap-2 border-b border-dotted border-secondary pb-2">
                <span>Cắt da chuyên sâu</span>
                <span className="ml-auto">Bao gồm</span>
              </li>
              <li className="flex items-center gap-2 border-b border-dotted border-secondary pb-2">
                <span>Sơn Gel 2 lớp bền</span>
                <span className="ml-auto">Bao gồm</span>
              </li>
              <li className="flex items-center gap-2 border-b border-dotted border-secondary pb-2">
                <span>Dưỡng viền móng</span>
                <span className="ml-auto">Bao gồm</span>
              </li>
            </ul>
          </CardContent>
          <CardFooter>
            <Link href="#booking">
              <Button className="w-full py-6 rounded-xl bg-primary text-on-primary font-bold shadow-lg shadow-primary/20">
                Đặt lịch ngay
              </Button>
            </Link>
          </CardFooter>
        </Card>

        {/* Price Card 3 */}
        <Card className="bg-surface border-outline-variant/30 rounded-3xl flex flex-col shadow-none">
          <CardHeader className="items-center pb-2">
            <span className="text-on-surface-variant font-label-sm uppercase mb-2">Cao cấp</span>
            <CardTitle className="text-headline-md font-semibold text-on-surface text-xl">Premium Art</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center flex-1">
            <div className="text-primary font-bold text-3xl mb-8">399.000đ+</div>
            <ul className="w-full space-y-4 text-on-surface-variant text-sm">
              <li className="flex items-center gap-2 border-b border-dotted border-secondary pb-2">
                <span>Thiết kế theo mẫu</span>
                <span className="ml-auto">Unlimited</span>
              </li>
              <li className="flex items-center gap-2 border-b border-dotted border-secondary pb-2">
                <span>Đính đá Swarovski</span>
                <span className="ml-auto">Bao gồm</span>
              </li>
              <li className="flex items-center gap-2 border-b border-dotted border-secondary pb-2">
                <span>Chăm sóc móng hư tổn</span>
                <span className="ml-auto">Bao gồm</span>
              </li>
            </ul>
          </CardContent>
          <CardFooter>
            <Button variant="outline" className="w-full py-6 rounded-xl border-secondary text-secondary font-medium">Chọn gói</Button>
          </CardFooter>
        </Card>
      </div>
    </section>
  );
}
