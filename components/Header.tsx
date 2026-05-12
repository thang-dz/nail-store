import { Button } from "./ui/button";
import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-surface/90 backdrop-blur-md sticky top-0 z-[100] shadow-[0px_4px_30px_rgba(121,84,101,0.06)] h-20 flex items-center">
      <div className="flex justify-between items-center w-full px-gutter max-w-container-max mx-auto h-20">
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <span
            className="material-symbols-outlined text-primary text-3xl"
            data-icon="spa"
          >
            spa
          </span>
          <h1 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary tracking-tight">
            Luxurry Nail Spa
          </h1>
        </Link>
        <nav className="hidden md:flex gap-8 items-center absolute left-1/2 -translate-x-1/2">
          <Link href="/" className="text-on-surface-variant hover:text-primary transition-colors font-medium">Trang chủ</Link>
          <Link href="/services" className="text-on-surface-variant hover:text-primary transition-colors font-medium">Dịch vụ</Link>
        </nav>
        <Link href="/#booking">
          <Button className="hidden md:flex bg-primary text-on-primary px-6 py-2 rounded-xl font-medium hover:opacity-80 transition-opacity">
            Đặt lịch ngay
          </Button>
        </Link>
      </div>
    </header>
  );
}
