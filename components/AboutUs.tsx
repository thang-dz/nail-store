export default function AboutUs() {
  return (
    <section className="py-section-gap-mobile md:py-section-gap-desktop px-gutter max-w-container-max mx-auto">
      <div className="flex flex-col md:flex-row gap-stack-lg items-center">
        <div className="w-full md:w-1/2">
          <div className="relative">
            <img alt="Professional Nail Artistry" className="rounded-[40px] w-full aspect-[4/5] object-cover shadow-xl" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAo8L1_q_fBHRWFREGxgTzeyn_J7jrhINdsR71X4DUtq1vhhKc55VRRmtbJOkEnMhQeYsBFh0i3Kza4i160rm92YdrIIBC1tz2RbU6qBBXnxZ-pGMR1UeSJvDXVhC8uYKcfbiC-bM3LX5Ra0qEOgNYK0Zy0z2_t3MHCwuIaElMfyX0NEvJHNWUVWrue_04hCBfWlB6rlC93Fffe_6Fb_lOg3vjKrdqD20ZDKFKEG2_UlYJyvRDQ4SCQdTFy5PCx9WguaNWS9wAexlIg"/>
            <div className="absolute -bottom-6 -right-6 bg-surface p-6 rounded-2xl shadow-lg border border-outline-variant/30 hidden md:block">
              <div className="text-secondary font-headline-md">10+</div>
              <div className="text-on-surface-variant text-sm">Năm kinh nghiệm</div>
            </div>
          </div>
        </div>
        <div className="w-full md:w-1/2 space-y-6">
          <span className="text-primary font-label-sm tracking-widest uppercase">Về chúng tôi</span>
          <h3 className="font-headline-lg text-headline-lg-mobile text-on-surface">Nơi vẻ đẹp được chăm sóc tận tâm</h3>
          <p className="text-on-surface-variant font-body-lg">Tại L'Éclat Nail Spa, mỗi bộ móng là một tác phẩm nghệ thuật. Chúng tôi tự hào mang đến dịch vụ 5 sao với:</p>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <span className="material-symbols-outlined text-secondary" data-icon="verified">verified</span>
              <span>Sản phẩm sơn cao cấp, nhập khẩu chính hãng, an toàn cho móng.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="material-symbols-outlined text-secondary" data-icon="sanitizer">sanitizer</span>
              <span>Quy trình tiệt trùng dụng cụ chuẩn y khoa, đảm bảo vệ sinh.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="material-symbols-outlined text-secondary" data-icon="school">school</span>
              <span>Đội ngũ kỹ thuật viên tay nghề cao với hơn 5 năm kinh nghiệm.</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
