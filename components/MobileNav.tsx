export default function MobileNav() {
  return (
    <nav className="fixed bottom-0 w-full z-50 md:hidden bg-surface shadow-[0px_-4px_30px_rgba(121,84,101,0.08)] rounded-t-xl">
      <div className="flex justify-around items-center px-4 py-3 w-full">
        <a className="flex flex-col items-center justify-center text-primary font-bold" href="#">
          <span className="material-symbols-outlined" data-icon="home">home</span>
          <span className="text-[10px] mt-1">Trang chủ</span>
        </a>
        <a className="flex flex-col items-center justify-center text-outline" href="#">
          <span className="material-symbols-outlined" data-icon="content_cut">content_cut</span>
          <span className="text-[10px] mt-1">Dịch vụ</span>
        </a>
        <a className="flex flex-col items-center justify-center text-primary font-bold scale-110 -translate-y-2 bg-surface p-2 rounded-full shadow-lg border border-primary-container/30" href="#booking">
          <span className="material-symbols-outlined icon-fill" data-icon="calendar_month">calendar_month</span>
          <span className="text-[10px] mt-1">Đặt lịch</span>
        </a>
        <a className="flex flex-col items-center justify-center text-outline" href="#">
          <span className="material-symbols-outlined" data-icon="location_on">location_on</span>
          <span className="text-[10px] mt-1">Liên hệ</span>
        </a>
      </div>
    </nav>
  );
}
