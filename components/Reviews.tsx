import { Card, CardContent } from "@/components/ui/card";

export default function Reviews() {
  return (
    <section className="bg-primary/5 py-section-gap-mobile md:py-section-gap-desktop">
      <div className="max-w-container-max mx-auto px-gutter">
        <h3 className="font-headline-lg text-center mb-12">
          Khách hàng nói gì về Luxurry
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Review 1 */}
          <Card className="bg-white rounded-3xl shadow-sm border-none">
            <CardContent className="p-8 space-y-4">
              <div className="flex text-secondary-fixed-dim">
                <span className="material-symbols-outlined icon-fill">star</span>
                <span className="material-symbols-outlined icon-fill">star</span>
                <span className="material-symbols-outlined icon-fill">star</span>
                <span className="material-symbols-outlined icon-fill">star</span>
                <span className="material-symbols-outlined icon-fill">star</span>
              </div>
              <p className="font-body-lg italic text-on-surface-variant text-base">
                &quot;Rất hài lòng, móng bền 3 tuần mà vẫn bóng đẹp như mới làm.
                Không gian spa thơm và thư giãn cực kỳ.&quot;
              </p>
              <div className="flex items-center gap-4 pt-4">
                <div className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center text-primary font-bold">
                  MA
                </div>
                <div>
                  <div className="font-bold">Minh Anh</div>
                  <div className="text-sm text-on-surface-variant">
                    Khách hàng thân thiết
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          {/* Review 2 */}
          <Card className="bg-white rounded-3xl shadow-sm border-none">
            <CardContent className="p-8 space-y-4">
              <div className="flex text-secondary-fixed-dim">
                <span className="material-symbols-outlined icon-fill">star</span>
                <span className="material-symbols-outlined icon-fill">star</span>
                <span className="material-symbols-outlined icon-fill">star</span>
                <span className="material-symbols-outlined icon-fill">star</span>
                <span className="material-symbols-outlined icon-fill">star</span>
              </div>
              <p className="font-body-lg italic text-on-surface-variant text-base">
                &quot;Kỹ thuật viên rất tỉ mỉ, mình làm móng nghệ thuật ở nhiều
                nơi nhưng ở đây là ưng ý nhất. Sẽ quay lại!&quot;
              </p>
              <div className="flex items-center gap-4 pt-4">
                <div className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center text-primary font-bold">
                  LC
                </div>
                <div>
                  <div className="font-bold">Linh Chi</div>
                  <div className="text-sm text-on-surface-variant">
                    Thành viên VIP
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
