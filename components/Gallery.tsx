import Image from "next/image";
import Link from "next/link";

export default function Gallery() {
  return (
    <section className="py-section-gap-mobile md:py-section-gap-desktop px-gutter max-w-container-max mx-auto" id="gallery">
      <div className="text-center mb-12">
        <h3 className="font-headline-lg text-headline-lg-mobile mb-2">
          Bộ sưu tập móng đẹp
        </h3>
        <p className="text-on-surface-variant">
          Những tác phẩm mới nhất tại salon.
        </p>
      </div>
      <div className="masonry-grid">
        <Link href="/gallery/1" className="masonry-item relative w-full aspect-[1/2] block group rounded-2xl overflow-hidden shadow-md">
          <Image
            alt="Nail Art 1"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            fill
            sizes="(max-width: 768px) 50vw, 33vw"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBTyCG84ulCkHMyE1G0KC79OT9AL-U34CjlSQmuMAOKS1PRj2vtq4IxQR0ORElBKqVL6jKQQM8i3iG08O6rwZLMx2MEZ5nBhKZLoXB6ewglb0-5HPsl30DptoMTmml9F6tQQbBBjE2qu7Kti6S3awOlc3YUaf5gpN-weh_oKue4wxvdjNi2JfDMCs_la3rYOrj04n25zWEsPmuDePa8KogmMD95-Q1xTfgVtx9W9jRH_Tagguvyu2z1gOFnNrHLELaOAe9CTFv9Negn"
          />
        </Link>
        <Link href="/gallery/2" className="masonry-item relative w-full aspect-square block group rounded-2xl overflow-hidden shadow-md">
          <Image
            alt="Nail Art 2"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            fill
            sizes="(max-width: 768px) 50vw, 33vw"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCauK5TZBFBbTp2ssP10zkihDrR0-OpgOw4W0ceSL68F1RAry0dD8oQazZPlGXNoMWY6HA0_yg9R24LF42DsQ4ebDSjhXiNKAVBac-ogJr1HrsWzmgWiyuGkImdPvWHWh3qedHJHkXAyGruttP9xI-37VODM-EcawjdRMqSllgk8ME0_tDHAj5MGrp8FyV-HEbzNjPuZRMdzD31rAV9S4M8qqlUluUIAITq8yzZW23jUKULYVEGOpIS-WTeGchbPeYT18o-G7GmaaWU"
          />
        </Link>
        <Link href="/gallery/3" className="masonry-item relative w-full aspect-[4/5] block group rounded-2xl overflow-hidden shadow-md">
          <Image
            alt="Nail Art 3"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            fill
            sizes="(max-width: 768px) 50vw, 33vw"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBUnhC_vjF09g7ooUwY1ZcnAZKAusVCBOjn_TmEDdXql5tZ0dUP4gYd69fOqB6Hgar_NrPiIsJerTJ9zMHk0PHj8soKgvqf411iHfKcPwGInTnum9vjkE8wfxC9eicDwXSkJU6CNVVPivuVIHz8ZrmthvU2tQbfG6Nssw7_Llz8H1d5WHSA-sXwxxFsjDeys6xOwzi96govLuZbhOqtBZXsmBdvAPGmz_ggwciuadM5E-k1fJgR2gq-4RiN74raA_jn8iIH9u32MQpE"
          />
        </Link>
        <Link href="/gallery/4" className="masonry-item relative w-full aspect-square block group rounded-2xl overflow-hidden shadow-md">
          <Image
            alt="Nail Art 4"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            fill
            sizes="(max-width: 768px) 50vw, 33vw"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDEU70Ep8QfBLg3jkzsTwQp3ha7bPJu3fKQuZphghGKO5D_jawlswHb2IonyMP90mSfifWPNLf_zjzdZsJJklCOMwAKtShkyiyO44Aw6oShqtmtMpfGucMBNdrgzas4-zFEzX_hRy_wslFe-U8t6gUXVLYR1MHjZKnRo_E00uo6P6s8aRiN3sSjb50NybQZtoON9aSb6-X6dPq_q9SIPpLzYwzHxhi_RdQnmPTf-fSDJym-4ODN4M8os6W1gWuXymscfOiWp65n_m56"
          />
        </Link>
        <Link href="/gallery/5" className="masonry-item relative w-full aspect-[3/4] block group rounded-2xl overflow-hidden shadow-md">
          <Image
            alt="Nail Art 5"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            fill
            sizes="(max-width: 768px) 50vw, 33vw"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDjgCoKj70vmchoRQo1JtBSRh3UXgrJ-JU08CC1ovcB4J9KrR32Vk09ED8qHuXHzyHaynwPvo2maITCuNVlKp4FhaSjpV9GC9lLDFyOlnuJMpddPK2lLKAxRwV_nzSfSsEV_4XCalOV-UOavvYjkKWKvhpj11iAVzm-Kg2XO9BqCLknxLREcUUtPcsdoaZMg7Py_727ybBhVDH3EprAz2wdOj-ND7CTNHedUNKlqyT4FJBMX-DheMKTvqSSszOF5OI-S0Sjfp8_8743"
          />
        </Link>
        <Link href="/gallery/6" className="masonry-item relative w-full aspect-square block group rounded-2xl overflow-hidden shadow-md">
          <Image
            alt="Nail Art 6"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            fill
            sizes="(max-width: 768px) 50vw, 33vw"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4i2I6Ja6YNrmYvjQHESvRe4ba6Y50Q5lFkTyv__FMbhfuCdQN2_GupvwfZLvVsjkvsuu5LbSL29XjyCT9mu77l2vtzBWATBftZPuwvL0fM8TR5NdL5mAtym2-1X41dSQ4EqMevrAoXCw_d1dP5HhsUMuc1xt3YtXx5jB8Cnn08LjpVfVP_aEqrPvmlcFqW7q90O8OgSBLRWcuDus0l3hW-rAvU6Nmg7azCWNN6OPe69gvkeNVLLKmFQz6DNO6EhJo3zDuRCYF4cH-"
          />
        </Link>
      </div>
    </section>
  );
}
