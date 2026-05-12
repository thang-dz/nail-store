import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";

import { Metadata } from "next";

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  // In a real app, you would fetch data here based on params.id
  return {
    title: `Chi Tiết Mẫu Móng | L'Éclat Nail Spa`,
    description: "Khám phá chi tiết mẫu thiết kế móng nghệ thuật độc đáo tại L'Éclat Nail Spa.",
  };
}

export default function NailDetailsPage({ params }: { params: { id: string } }) {
  return (
    <main className="pt-24 pb-16 md:pt-32 md:pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "Trang chủ",
                "item": "https://leclatnailspa.vn"
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": "Bộ sưu tập",
                "item": "https://leclatnailspa.vn/#gallery"
              },
              {
                "@type": "ListItem",
                "position": 3,
                "name": "Hoa Hồng Pháp",
                "item": `https://leclatnailspa.vn/gallery/${params.id}`
              }
            ]
          })
        }}
      />
      {/* Gallery Detail Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex flex-col md:grid md:grid-cols-12 gap-8">
          {/* Left: High-Quality Image Display */}
          <div className="md:col-span-7 lg:col-span-8">
            <div className="relative group overflow-hidden rounded-[20px] bg-surface-container-low aspect-[4/5] md:aspect-[16/11]">
              <Image 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQc6kwPh-Wm4ZVC2jI1pxUwYPJiUz66xI1JoOKnH53S6nmX80sZB97iDvxLuS_USWucUCBhV24ty-iZYTX_n0mw1rybjpXayUeJd2eE9iPDqOWisw8exdO7PlUmrQTKJEiAlIQ8JOU24h7cgjWD8axQvSv_-ZkI05aBCNsMW39hJRonYgL3_lWsAQfhlJCcvipRlHpYJWoV3Hhu0Fl3stE_iH8bof-Fn8f0E-eeTU5qNsku-rpBTJzy2_ZMm6Lm8Oz4qx7lLTmzNgL"
                alt="Hoa Hồng Pháp (French Rose)"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent pointer-events-none"></div>
            </div>

            {/* Thumbnails */}
            <div className="mt-6 flex gap-4 overflow-x-auto pb-4 custom-scrollbar">
              <div className="flex-shrink-0 w-24 h-24 rounded-xl overflow-hidden border-2 border-primary cursor-pointer transition-all duration-300 relative">
                <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuAxGp74VGqjZ_2c16EPPckfYTqmIiCu53K64aH4KKhlwmCkrYU0_2HfnioMJHVQhFEYVp9C5-iwUYAdm13rzhiNFnoV7a3zgG7yV2BIVuYJf8MwVQ8yfbI2tOurSHxOGyvKKEGrzJvVONrmuA_0XsO3I_UkXpvoYvNTUjt3Qvfg5k_OvvzGPj1oV-D9ACa766hiYYutVY7ypmGFCfZBWLByHfcda6mlxjMZ60sY8ncLdhz5RuY4mPT-06IWmpmrBkWkPFM5o7yR5WGg" alt="Thumb 1" fill className="object-cover" />
              </div>
              <div className="flex-shrink-0 w-24 h-24 rounded-xl overflow-hidden border border-transparent hover:border-outline-variant cursor-pointer transition-all duration-300 relative">
                <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuBE9ZHGiy1wppVadVPTvpifwFd-WCizGyIEG07BpYlp0Dh13Emp28tdTEnliJYIv9hqVZFSKxJ55AJrFuu0_JtmvxEt4_HrXyop12PfOEctqWoR3YweMkFmVE5xaaM_1-SuCNYwjFVihqFbD1h4OdCln5cHdZzLsS8VU_0NuL_jdYAdxtvwj7fxX1rxHvGKKpioRRlAzKRO54amSkEJ9z2E2zGvmCeRLjQYgSTQVJEbO567avTAnT-gEMQCKrcebOhasNOPP5ceDn_Y" alt="Thumb 2" fill className="object-cover" />
              </div>
              <div className="flex-shrink-0 w-24 h-24 rounded-xl overflow-hidden border border-transparent hover:border-outline-variant cursor-pointer transition-all duration-300 relative">
                <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuAeZJhIjtWRYzu83sny5okaxJddzr79zf13ABwkbJAhJpLJkCYJfu6P7dAenv-3OhNd2IEad-p2-eYkjaJBvLqouklzejxZIS4caSaQAO3ep-0OL_bAWKGuNIyCoUNy7fg8mXfuF_GnBooheQLEXIrvohJ2o2wfb0gStUhyJ7ZEW1RFlogmVsG5uGKRZEBY-XGPAZn2ZODa2NsCBkYzLUSqlpqhh0ZuflGO63yMbOCRROnybgp8VrSl_vhFcSRaKZEGgOeUCwX1lbKq" alt="Thumb 3" fill className="object-cover" />
              </div>
            </div>
          </div>

          {/* Right: Content & Action */}
          <div className="md:col-span-5 lg:col-span-4 flex flex-col">
            <nav className="flex items-center gap-2 mb-4 text-on-surface-variant text-sm font-medium tracking-wide">
              <Link href="/#gallery" className="hover:text-primary">Bộ sưu tập</Link>
              <span className="material-symbols-outlined text-[16px]">chevron_right</span>
              <span className="text-primary font-semibold">Hoa Hồng Pháp</span>
            </nav>
            
            <h1 className="text-4xl text-primary font-semibold mb-2">Hoa Hồng Pháp (French Rose)</h1>
            
            <div className="flex items-center gap-2 mb-8">
              <div className="flex text-secondary">
                <span className="material-symbols-outlined text-sm icon-fill">star</span>
                <span className="material-symbols-outlined text-sm icon-fill">star</span>
                <span className="material-symbols-outlined text-sm icon-fill">star</span>
                <span className="material-symbols-outlined text-sm icon-fill">star</span>
                <span className="material-symbols-outlined text-sm icon-fill">star</span>
              </div>
              <span className="text-on-surface-variant text-sm">(128 đánh giá)</span>
            </div>
            
            <p className="text-on-surface-variant mb-8 leading-relaxed">
              Mẫu thiết kế độc bản lấy cảm hứng từ những cánh hồng buổi sớm tại Paris. Kết hợp giữa kỹ thuật ombre tinh tế và các họa tiết hoa được vẽ tay tỉ mỉ bởi các nghệ nhân cấp cao.
            </p>

            {/* Technical Details Bento Grid */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-surface-container-low p-4 rounded-xl border border-outline-variant/30">
                <span className="material-symbols-outlined text-primary mb-2">brush</span>
                <h4 className="text-sm font-bold text-on-surface mb-1">Kỹ thuật</h4>
                <p className="text-on-surface-variant text-[13px]">Vẽ tay, Ombre</p>
              </div>
              <div className="bg-surface-container-low p-4 rounded-xl border border-outline-variant/30">
                <span className="material-symbols-outlined text-primary mb-2">diamond</span>
                <h4 className="text-sm font-bold text-on-surface mb-1">Phụ kiện</h4>
                <p className="text-on-surface-variant text-[13px]">Đá Swarovski</p>
              </div>
              <div className="bg-surface-container-low p-4 rounded-xl border border-outline-variant/30">
                <span className="material-symbols-outlined text-primary mb-2">schedule</span>
                <h4 className="text-sm font-bold text-on-surface mb-1">Thời gian</h4>
                <p className="text-on-surface-variant text-[13px]">90 - 120 phút</p>
              </div>
              <div className="bg-surface-container-low p-4 rounded-xl border border-outline-variant/30">
                <span className="material-symbols-outlined text-primary mb-2">verified</span>
                <h4 className="text-sm font-bold text-on-surface mb-1">Độ bền</h4>
                <p className="text-on-surface-variant text-[13px]">3 - 4 tuần</p>
              </div>
            </div>

            {/* Booking Widget */}
            <div className="mt-auto space-y-4">
              <div className="flex items-center justify-between p-4 bg-primary-container/30 rounded-xl">
                <span className="text-sm font-medium tracking-wide text-on-primary-container">Giá tham khảo</span>
                <span className="text-2xl font-semibold text-primary">850.000đ</span>
              </div>
              <Button className="w-full py-6 rounded-xl text-lg shadow-lg hover:scale-[1.02] transition-transform duration-300">
                Yêu cầu mẫu này
              </Button>
              <Button variant="outline" className="w-full py-6 rounded-xl text-lg border-secondary text-secondary hover:bg-secondary/5 transition-colors duration-300">
                Tư vấn qua Zalo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Similar Designs Section */}
      <section className="mt-24 bg-surface-container-lowest py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex justify-between items-end mb-8">
            <div>
              <span className="text-secondary text-sm tracking-widest uppercase mb-2 block font-medium">Gợi ý cho bạn</span>
              <h2 className="text-4xl font-semibold text-on-surface">Mẫu tương tự</h2>
            </div>
            <Link href="/#gallery" className="text-primary font-bold flex items-center gap-1 hover:gap-2 transition-all">
              Xem tất cả <span className="material-symbols-outlined">arrow_forward</span>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Similar Item 1 */}
            <Card className="group bg-surface rounded-[20px] overflow-hidden shadow-sm hover:-translate-y-2 transition-all duration-300 border-none">
              <div className="aspect-[3/4] overflow-hidden relative">
                <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuDOmSsgZ6Q-pm_MlA42_rMh85N5u2Mp8Tu8PAn7smfrC-s0l63ibUvs4iueyPr0q2wDtQmuku6XlpebY5lmSm-YIiRnSsM5LY58T8DcOo8bZgd39AVjslGvA6oz5PgF72fTv812kxabi6SDP0y9cfM60n6Zfbq2KoQQU5zy7-OLhYsGIO7yaI0Qp5u_AYeSppWFPzoZ3iUrqvzUQUC8cUmglqUUXDPOlNeU_d5ZsC8xdkifXrTZbpNL3eVYUJEJOddrrt56Ma2zi5M6" alt="Cẩm Thạch Trắng" fill className="object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>
              <CardContent className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-medium text-secondary">Cẩm Thạch Trắng</h3>
                  <span className="text-primary font-bold">720k</span>
                </div>
                <p className="text-on-surface-variant text-sm line-clamp-2">Kỹ thuật loang màu tự nhiên kết hợp với vàng lá 24k sang trọng.</p>
              </CardContent>
            </Card>

            {/* Similar Item 2 */}
            <Card className="group bg-surface rounded-[20px] overflow-hidden shadow-sm hover:-translate-y-2 transition-all duration-300 border-none">
              <div className="aspect-[3/4] overflow-hidden relative">
                <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuB2HrjnGd4ZGZdyjnXOgipgAvVyBVjoAgoKsR0jXbD3nS25cL5Z5tRj866kIiItkQPcMUcdpot-n4-73Cyf1njC5rM7XgGhdC7c9Mzxee9jX-f618CMjK7LVurLWJHKc0iLbuN6FFRAri2X-bRQJ6iN9aab0xcNhbf5-FjS9Nf7sNskh17F1KCJdYSABgEWBmiYftvsq1vVIt1_S_9ut3FZhNuVlTclCkuzvRGTEmCFy8p00kzveTQfmbQZose3L7BJdzSl_KxajvpH" alt="Minimalist Gold" fill className="object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>
              <CardContent className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-medium text-secondary">Minimalist Gold</h3>
                  <span className="text-primary font-bold">650k</span>
                </div>
                <p className="text-on-surface-variant text-sm line-clamp-2">Sự tinh tế đến từ những đường nét tối giản và điểm nhấn kim loại.</p>
              </CardContent>
            </Card>

            {/* Similar Item 3 */}
            <Card className="group bg-surface rounded-[20px] overflow-hidden shadow-sm hover:-translate-y-2 transition-all duration-300 border-none">
              <div className="aspect-[3/4] overflow-hidden relative">
                <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuB0AvFpjsA1qSJ3fCFbGM1xrjvTSl24Nok7mPWcNYQCQ10nDSwS3jeXDHUjKmBnt3SmR2lApQ_OWV0IoHMjsqCKy_S0nPZXFpTe1rXBRHKCfygm6xqYyyGuavDpwweAGz_7lxRZItraBCybaBDpS3LzHXzBtKH4jhdE612zyzLcFcDNJhL9RlglxGoq3W6Mv1N6eyvQSlaj76h9VlxDVLVkOfDtq4f7I0n_5E0aN4aCpo2MCriH5EGBMZnJDeBwS1Fn-MwbA49rlCc9" alt="Lavender Mist" fill className="object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>
              <CardContent className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-medium text-secondary">Lavender Mist</h3>
                  <span className="text-primary font-bold">780k</span>
                </div>
                <p className="text-on-surface-variant text-sm line-clamp-2">Sắc tím oải hương nhẹ nhàng kết hợp với bột nhũ mịn cao cấp.</p>
              </CardContent>
            </Card>

            {/* Similar Item 4 */}
            <Card className="group bg-surface rounded-[20px] overflow-hidden shadow-sm hover:-translate-y-2 transition-all duration-300 border-none">
              <div className="aspect-[3/4] overflow-hidden relative">
                <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuCHRO04XZ63enhTuna3IZOZRJ6W0hsJRc-napQWKA4fKSXcQkvL44zVWVWMtd0tx2ha_ZSBob7uIqIhfErZUBF4Iln7K3gBQu51QbFJMZriZ4sCxZf8LlcXEFagrZp-dOMnd2kaFaX5dXizasb0o34ropMbydU1gPnuczGGYgxVV2hyVA_UsogYaX93FKowY9NEwRkq-VwefhklUsYHAh9_eUT_S9CkO3qQ1t7UwVwXVqxDtMKty0KuWb_9jjMasllGLU2DxIMwUOo1" alt="Royal Velvet" fill className="object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>
              <CardContent className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-medium text-secondary">Royal Velvet</h3>
                  <span className="text-primary font-bold">920k</span>
                </div>
                <p className="text-on-surface-variant text-sm line-clamp-2">Sự kết hợp hoàn hảo giữa nhung đỏ cổ điển và đá pha lê tinh xảo.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </main>
  );
}
