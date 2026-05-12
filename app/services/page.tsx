import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";

export default function ServicesPage() {
  return (
    <main className="pt-32 pb-24 md:pb-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            "itemListElement": [
              {
                "@type": "ListItem",
                "position": 1,
                "item": {
                  "@type": "Service",
                  "name": "Manicure Cơ Bản",
                  "description": "Cắt tỉa da, tạo dáng móng và dưỡng móng chuyên sâu với tinh dầu organic.",
                  "offers": {
                    "@type": "Offer",
                    "price": "150000",
                    "priceCurrency": "VND"
                  }
                }
              },
              {
                "@type": "ListItem",
                "position": 2,
                "item": {
                  "@type": "Service",
                  "name": "Manicure Spa Thảo Mộc",
                  "description": "Liệu trình bao gồm tẩy tế bào chết muối biển, ngâm thảo mộc và massage tay thư giãn.",
                  "offers": {
                    "@type": "Offer",
                    "price": "250000",
                    "priceCurrency": "VND"
                  }
                }
              },
              {
                "@type": "ListItem",
                "position": 3,
                "item": {
                  "@type": "Service",
                  "name": "Manicure Paraffin",
                  "description": "Dưỡng ẩm sâu với sáp Paraffin ấm, giúp da tay mềm mịn và trẻ hóa tức thì.",
                  "offers": {
                    "@type": "Offer",
                    "price": "350000",
                    "priceCurrency": "VND"
                  }
                }
              }
            ]
          })
        }}
      />
      {/* Hero Section */}
      <section className="px-4 md:px-6 max-w-7xl mx-auto text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-semibold text-primary mb-4">Danh Mục Dịch Vụ</h1>
        <p className="text-lg text-on-surface-variant max-w-2xl mx-auto">
          Khám phá trải nghiệm chăm sóc móng chuyên nghiệp với những liệu trình được thiết kế riêng để tôn vinh vẻ đẹp của bạn.
        </p>
      </section>

      {/* Category Tabs */}
      <div className="px-4 md:px-6 max-w-7xl mx-auto mb-16 flex flex-wrap gap-2 justify-center">
        <Badge className="bg-primary-container text-on-primary-container px-6 py-2 rounded-full text-sm cursor-pointer shadow-sm hover:bg-primary-container">Tất cả</Badge>
        <Badge variant="secondary" className="bg-surface-container text-on-surface-variant px-6 py-2 rounded-full text-sm cursor-pointer hover:bg-primary-container/50 transition-colors">Manicure</Badge>
        <Badge variant="secondary" className="bg-surface-container text-on-surface-variant px-6 py-2 rounded-full text-sm cursor-pointer hover:bg-primary-container/50 transition-colors">Pedicure</Badge>
        <Badge variant="secondary" className="bg-surface-container text-on-surface-variant px-6 py-2 rounded-full text-sm cursor-pointer hover:bg-primary-container/50 transition-colors">Sơn Gel & Nghệ thuật</Badge>
        <Badge variant="secondary" className="bg-surface-container text-on-surface-variant px-6 py-2 rounded-full text-sm cursor-pointer hover:bg-primary-container/50 transition-colors">Nối móng</Badge>
      </div>

      {/* Services Grid */}
      <div className="px-4 md:px-6 max-w-7xl mx-auto">
        {/* Category: Manicure */}
        <div className="mb-24">
          <div className="flex items-center gap-4 mb-8">
            <h3 className="text-3xl font-semibold text-primary">Chăm sóc móng tay (Manicure)</h3>
            <div className="h-px flex-1 bg-outline-variant"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Service Card 1 */}
            <Card className="bg-white rounded-[20px] overflow-hidden shadow-sm hover:-translate-y-1 transition-all duration-300 border-surface-container-low flex flex-col">
              <div className="h-56 w-full relative">
                <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuC1uzmylPYIjU0z4UZtYVUxopk07c0TMPDT0fS1-sfQr3crUDeA83l7_InIDzRvsVFEKzhQFaDdeAQBFMcQrGhyZCUbUp2G7dzpWHYA93PycqWOkn58SsX7AOL_YFCdeFCBuzPrR7x4a9230Tpl-3SlaBqcaurdfPAsMMPYKKZdIG98TMNQUty4_LJyPEeEeYWVcorlvVMsY0cZWnMnN_3RBBeWuGXq_3Vf4ei6ARNI2rYNfQQyxtzsLfZOBfhPYUyeU1up1l8qZfUq" alt="Manicure Cơ Bản" fill className="object-cover" />
              </div>
              <CardContent className="p-8 flex flex-col flex-1">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-xl font-semibold text-primary">Manicure Cơ Bản</h4>
                  <span className="text-lg font-semibold text-secondary">150.000đ</span>
                </div>
                <p className="text-on-surface-variant mb-8">Cắt tỉa da, tạo dáng móng và dưỡng móng chuyên sâu với tinh dầu organic.</p>
                <div className="mt-auto pt-4 flex justify-between items-center border-t border-surface-container">
                  <span className="text-sm text-on-surface-variant/70 italic">45 phút</span>
                  <Button className="px-5 py-2 rounded-xl text-sm transition-all hover:bg-on-primary-container">Chọn</Button>
                </div>
              </CardContent>
            </Card>

            {/* Service Card 2 */}
            <Card className="bg-white rounded-[20px] overflow-hidden shadow-sm hover:-translate-y-1 transition-all duration-300 border-surface-container-low flex flex-col">
              <div className="h-56 w-full relative">
                <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuBkei8jnvgiv95kCrl4ljCaXRaganDPD_XEmTmqey_ZiCSu5REnt-qnMrqal9Rp0_YkUSp1vDh8Bzx7Egt7h5RFxR2YkOwIGBn33ZMmqua-77gt00E8L1r5bZJe5xopYcfVN7BEZ46zTumOhu0dLSgvAEtdvGwwTt3Ud9671iAaH9UJ-8en_4pcSnMOLTmrjpee_BMAI7yNDm3LHwnSBWfgBh8B79z1kZVtgRQAswurNaEaky9kxKbxwOON3D2G1Iw55Zq6LIVG-eUx" alt="Manicure Spa Thảo Mộc" fill className="object-cover" />
              </div>
              <CardContent className="p-8 flex flex-col flex-1">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-xl font-semibold text-primary">Manicure Spa Thảo Mộc</h4>
                  <span className="text-lg font-semibold text-secondary">250.000đ</span>
                </div>
                <p className="text-on-surface-variant mb-8">Liệu trình bao gồm tẩy tế bào chết muối biển, ngâm thảo mộc và massage tay thư giãn.</p>
                <div className="mt-auto pt-4 flex justify-between items-center border-t border-surface-container">
                  <span className="text-sm text-on-surface-variant/70 italic">60 phút</span>
                  <Button className="px-5 py-2 rounded-xl text-sm transition-all hover:bg-on-primary-container">Chọn</Button>
                </div>
              </CardContent>
            </Card>

            {/* Service Card 3 */}
            <Card className="bg-white rounded-[20px] overflow-hidden shadow-sm hover:-translate-y-1 transition-all duration-300 border-surface-container-low flex flex-col">
              <div className="h-56 w-full relative">
                <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuCAHtvL7y4E314hp0mHiVKXWEYmeXPuKTWquATb2iIlKvjF-nkD7JBVanLMHmPdJUtZoML8WppxNLEi1xKAV_RelJTWojpuwtaYltkIeWJSomzZMfrISDlN6CRYraNLICfPQ-WQYpvT6ffF6BjkneN73PNIQQ9IcP_-fRpf1JJXieUZ3Lh1dPQZg7UJrSJHaL6NZcFRmgT_M1hfys2TxCEx69nqvc-URKpHcJvNZdRAKCQev_b9W5namyYKU7rzfpR-SH76DEI9qxEs" alt="Manicure Paraffin" fill className="object-cover" />
              </div>
              <CardContent className="p-8 flex flex-col flex-1">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-xl font-semibold text-primary">Manicure Paraffin</h4>
                  <span className="text-lg font-semibold text-secondary">350.000đ</span>
                </div>
                <p className="text-on-surface-variant mb-8">Dưỡng ẩm sâu với sáp Paraffin ấm, giúp da tay mềm mịn và trẻ hóa tức thì.</p>
                <div className="mt-auto pt-4 flex justify-between items-center border-t border-surface-container">
                  <span className="text-sm text-on-surface-variant/70 italic">75 phút</span>
                  <Button className="px-5 py-2 rounded-xl text-sm transition-all hover:bg-on-primary-container">Chọn</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Category: Pedicure & Special Services */}
        <div className="mb-24 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 flex flex-col gap-8">
            <div className="sticky top-24">
              <h3 className="text-3xl font-semibold text-primary mb-4">Chăm sóc móng chân (Pedicure)</h3>
              <p className="text-on-surface-variant mb-8">Hãy để đôi chân của bạn được nâng niu sau một ngày dài mệt mỏi với các liệu trình chuyên sâu.</p>
              <div className="relative w-full aspect-square rounded-3xl overflow-hidden shadow-sm">
                <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQBwtrevMIZLbzmB8lgdBtXpqQBlhC6KdGUCAVtOeIP5mRmvGHWSKGrPXycOUrObv187aI8JxbZexr12FguVMoXmBY6JBF9ojV7FTiVoNuCMpnSxOqAAfRVs_uayT4Qsqr_sp-KrhwFrBjeq2Fca9si9MLfQQL9ELjFrSvj461sk6J7s25rN5r_PnVqzas1-d_odePP5iSe7NHQHwIyH3QQiFJ-44tYv8lH-la7ZM4Y2NIjlhIKOE5ypte4Og1IWH2ftUa1cZjSKK4" alt="Pedicure Service" fill className="object-cover" />
              </div>
            </div>
          </div>
          <div className="lg:col-span-8 flex flex-col gap-6">
            {/* Service Row 1 */}
            <Card className="p-6 rounded-2xl shadow-sm border border-surface-container-low hover:scale-[1.01] transition-transform flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex-1">
                <h4 className="text-xl font-semibold text-primary mb-1">Pedicure Cơ Bản</h4>
                <p className="text-on-surface-variant">Ngâm chân, chà gót, cắt tỉa da và tạo dáng móng.</p>
              </div>
              <div className="flex items-center gap-8">
                <span className="text-lg font-semibold text-secondary">180.000đ</span>
                <Button variant="outline" className="border-secondary text-secondary px-6 py-2 rounded-xl text-sm hover:bg-secondary hover:text-white transition-all">Chọn</Button>
              </div>
            </Card>

            {/* Service Row 2 */}
            <Card className="p-6 rounded-2xl shadow-sm border border-surface-container-low hover:scale-[1.01] transition-transform flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex-1">
                <h4 className="text-xl font-semibold text-primary mb-1">Pedicure Spa Muối Biển</h4>
                <p className="text-on-surface-variant">Tẩy tế bào chết, massage bắp chân và ủ dưỡng chất phục hồi.</p>
              </div>
              <div className="flex items-center gap-8">
                <span className="text-lg font-semibold text-secondary">280.000đ</span>
                <Button variant="outline" className="border-secondary text-secondary px-6 py-2 rounded-xl text-sm hover:bg-secondary hover:text-white transition-all">Chọn</Button>
              </div>
            </Card>

            {/* Service Row 3 */}
            <Card className="p-6 rounded-2xl shadow-sm border border-surface-container-low hover:scale-[1.01] transition-transform flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex-1">
                <h4 className="text-xl font-semibold text-primary mb-1">Gói Chăm Sóc Toàn Diện (Combo)</h4>
                <p className="text-on-surface-variant">Kết hợp Manicure & Pedicure Spa cùng liệu trình massage đầu cổ vai gáy.</p>
              </div>
              <div className="flex items-center gap-8">
                <span className="text-lg font-semibold text-secondary">550.000đ</span>
                <Button className="px-6 py-2 rounded-xl text-sm transition-all hover:bg-on-primary-container">Chọn</Button>
              </div>
            </Card>
          </div>
        </div>

        {/* Category: Gel & Art */}
        <div className="mb-24">
          <div className="flex items-center gap-4 mb-8">
            <h3 className="text-3xl font-semibold text-primary">Sơn Gel & Nghệ thuật</h3>
            <div className="h-px flex-1 bg-outline-variant"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Art Card 1 */}
            <Card className="relative group rounded-3xl overflow-hidden aspect-[16/9] shadow-sm border-none">
              <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuDV3QjGxEDvLTHD8zYl62Tt2y84FEWHfYCqS56uViCnPjYagkmGClwVtPTgwUN_inINB_h79RWunaDsvKTMUXnZyvayo0qlPH9ofNTTxFU8hTBrOuk6I3f8ieijKAUpbuBJHkwri5s9MmX2TMeFQKNsXpA3Lvzq3ZCsGIHRffgXuf7n1Q3MiYsaZ-r1vAYX4aCzUCibYB5o_np7XyqWytFxcp74AZm-GlmRT0HuboVDjnFXtVe1-nPE3TkBPnn6lH5u-PGJNridp9b5" alt="Sơn Gel Cao Cấp" fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent flex flex-col justify-end p-8">
                <h4 className="text-white text-2xl font-semibold mb-1">Sơn Gel Cao Cấp</h4>
                <p className="text-white/80 mb-4">Bền màu trên 3 tuần, bảo vệ móng tự nhiên.</p>
                <div className="flex justify-between items-center">
                  <span className="text-white text-lg font-semibold">120.000đ</span>
                  <Button variant="secondary" className="text-primary px-6 py-2 rounded-xl text-sm">Chọn</Button>
                </div>
              </div>
            </Card>

            {/* Art Card 2 */}
            <Card className="relative group rounded-3xl overflow-hidden aspect-[16/9] shadow-sm border-none">
              <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuBsZEyVZtBxcyw3yAkEZfEVnaHd8CHfuLGESUd_QN_36hChGiA6Oi6JR_rDHwKvRr8rHGQi37eVFgPlwhmos-gsuy0SfsEie2ArEzjyU3yOd57miHYTnKOeqfGgZFsmCCx0DTRETmXP2zAvkjuXoJyZKewjg18AIfg2yv3TRZU_wKoKHHcvaUChoDGPlM9d_aFxVVGkq7w5mVfVdrSp_5VELHwSJF5C6CX6Q6Asqdw4BTN7IJZSy573F4m8M_ObRo49v--kjjdACVZZ" alt="Nghệ Thuật Vẽ Móng" fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent flex flex-col justify-end p-8">
                <h4 className="text-white text-2xl font-semibold mb-1">Nghệ Thuật Vẽ Móng (Custom)</h4>
                <p className="text-white/80 mb-4">Thiết kế riêng theo phong cách cá nhân và yêu cầu.</p>
                <div className="flex justify-between items-center">
                  <span className="text-white text-lg font-semibold">Từ 50.000đ/móng</span>
                  <Button variant="secondary" className="text-primary px-6 py-2 rounded-xl text-sm">Chọn</Button>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Price List Table */}
        <div className="bg-white p-8 md:p-12 rounded-[32px] shadow-sm border border-surface-container-low max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <span className="text-secondary uppercase tracking-[0.2em] text-xs font-medium mb-2 block">Dịch vụ bổ sung</span>
            <h3 className="text-4xl font-semibold text-primary">Nối móng & Chỉnh sửa</h3>
          </div>
          
          <div className="space-y-6">
            <div className="flex justify-between items-baseline">
              <span className="text-lg text-on-surface font-medium">Nối móng đắp Gel</span>
              <div className="flex-1 mx-4 border-b border-dotted border-secondary/40 h-1"></div>
              <span className="text-lg font-semibold text-secondary">450.000đ</span>
            </div>
            <div className="flex justify-between items-baseline">
              <span className="text-lg text-on-surface font-medium">Nối móng đắp Bột (Acrylic)</span>
              <div className="flex-1 mx-4 border-b border-dotted border-secondary/40 h-1"></div>
              <span className="text-lg font-semibold text-secondary">400.000đ</span>
            </div>
            <div className="flex justify-between items-baseline">
              <span className="text-lg text-on-surface font-medium">Tháo móng nối / Phá sơn Gel</span>
              <div className="flex-1 mx-4 border-b border-dotted border-secondary/40 h-1"></div>
              <span className="text-lg font-semibold text-secondary">50.000đ</span>
            </div>
            <div className="flex justify-between items-baseline">
              <span className="text-lg text-on-surface font-medium">Dặm móng (Refill)</span>
              <div className="flex-1 mx-4 border-b border-dotted border-secondary/40 h-1"></div>
              <span className="text-lg font-semibold text-secondary">250.000đ</span>
            </div>
          </div>
          
          <div className="mt-12 text-center">
            <Button className="px-10 py-6 rounded-xl text-sm hover:scale-105 transition-transform shadow-sm">
              Đặt Lịch Tư Vấn
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}
