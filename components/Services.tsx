export default function Services() {
  return (
    <section className="bg-surface-container-low py-section-gap-mobile md:py-section-gap-desktop">
      <div className="max-w-container-max mx-auto px-gutter text-center mb-12">
        <h3 className="font-headline-lg text-headline-lg-mobile mb-4">Dịch vụ nổi bật</h3>
        <p className="text-on-surface-variant max-w-xl mx-auto">Tận hưởng các liệu trình chăm sóc chuyên sâu được thiết kế riêng cho bạn.</p>
      </div>
      <div className="max-w-container-max mx-auto px-gutter grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {/* Service cards */}
        <div className="bg-surface p-4 rounded-2xl shadow-sm border border-outline-variant/20 group">
          <div className="overflow-hidden rounded-xl mb-4">
            <img alt="Manicure & Gel" className="w-full aspect-square object-cover group-hover:scale-110 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDjgCoKj70vmchoRQo1JtBSRh3UXgrJ-JU08CC1ovcB4J9KrR32Vk09ED8qHuXHzyHaynwPvo2maITCuNVlKp4FhaSjpV9GC9lLDFyOlnuJMpddPK2lLKAxRwV_nzSfSsEV_4XCalOV-UOavvYjkKWKvhpj11iAVzm-Kg2XO9BqCLknxLREcUUtPcsdoaZMg7Py_727ybBhVDH3EprAz2wdOj-ND7CTNHedUNKlqyT4FJBMX-DheMKTvqSSszOF5OI-S0Sjfp8_8743"/>
          </div>
          <h4 className="font-bold text-secondary mb-1">Manicure & Gel</h4>
          <p className="text-xs text-on-surface-variant mb-2">Chăm sóc da tay cơ bản và sơn gel cao cấp.</p>
          <div className="flex justify-between items-center text-sm">
            <span className="font-bold text-primary">199.000đ</span>
            <span className="material-symbols-outlined text-secondary text-sm" data-icon="arrow_forward">arrow_forward</span>
          </div>
        </div>
        <div className="bg-surface p-4 rounded-2xl shadow-sm border border-outline-variant/20 group">
          <div className="overflow-hidden rounded-xl mb-4">
            <img alt="Pedicure Spa" className="w-full aspect-square object-cover group-hover:scale-110 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4i2I6Ja6YNrmYvjQHESvRe4ba6Y50Q5lFkTyv__FMbhfuCdQN2_GupvwfZLvVsjkvsuu5LbSL29XjyCT9mu77l2vtzBWATBftZPuwvL0fM8TR5NdL5mAtym2-1X41dSQ4EqMevrAoXCw_d1dP5HhsUMuc1xt3YtXx5jB8Cnn08LjpVfVP_aEqrPvmlcFqW7q90O8OgSBLRWcuDus0l3hW-rAvU6Nmg7azCWNN6OPe69gvkeNVLLKmFQz6DNO6EhJo3zDuRCYF4cH-"/>
          </div>
          <h4 className="font-bold text-secondary mb-1">Pedicure Spa</h4>
          <p className="text-xs text-on-surface-variant mb-2">Ngâm chân thảo dược và tẩy tế bào chết.</p>
          <div className="flex justify-between items-center text-sm">
            <span className="font-bold text-primary">250.000đ</span>
            <span className="material-symbols-outlined text-secondary text-sm" data-icon="arrow_forward">arrow_forward</span>
          </div>
        </div>
        <div className="bg-surface p-4 rounded-2xl shadow-sm border border-outline-variant/20 group">
          <div className="overflow-hidden rounded-xl mb-4">
            <img alt="Gel/Shellac" className="w-full aspect-square object-cover group-hover:scale-110 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAM85Anb_tvQP0z9_blqJ-tSQjnk9k8CDQ3nISxGyhxExdT4osuchNcY7SQNLQ5IrbhTHkrDhyid1I7gs7LqpVxr52WcqGupX5lfav5FF8JPlWz3JCYHJEOYDDrD_IDvscIajNUqW3AhPTQAawPk4b7qj64XcuiAEFPk_LKZVg4Yq4n9g0mohz-S3Qf4L8pCZp2VyO9PQJCeZK9MTj2dcrU8xQl2K3nEm7givGH4kJBe_pkpsvERRZ0Z6Flq8rDFm7sLOjQRzoBJMzo"/>
          </div>
          <h4 className="font-bold text-secondary mb-1">Gel/Shellac</h4>
          <p className="text-xs text-on-surface-variant mb-2">Sơn Gel cao cấp bền màu đến 4 tuần.</p>
          <div className="flex justify-between items-center text-sm">
            <span className="font-bold text-primary">220.000đ</span>
            <span className="material-symbols-outlined text-secondary text-sm" data-icon="arrow_forward">arrow_forward</span>
          </div>
        </div>
        <div className="bg-surface p-4 rounded-2xl shadow-sm border border-outline-variant/20 group">
          <div className="overflow-hidden rounded-xl mb-4">
            <img alt="Extension" className="w-full aspect-square object-cover group-hover:scale-110 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBTyCG84ulCkHMyE1G0KC79OT9AL-U34CjlSQmuMAOKS1PRj2vtq4IxQR0ORElBKqVL6jKQQM8i3iG08O6rwZLMx2MEZ5nBhKZLoXB6ewglb0-5HPsl30DptoMTmml9F6tQQbBBjE2qu7Kti6S3awOlc3YUaf5gpN-weh_oKue4wxvdjNi2JfDMCs_la3rYOrj04n25zWEsPmuDePa8KogmMD95-Q1xTfgVtx9W9jRH_Tagguvyu2z1gOFnNrHLELaOAe9CTFv9Negn"/>
          </div>
          <h4 className="font-bold text-secondary mb-1">Extension</h4>
          <p className="text-xs text-on-surface-variant mb-2">Nối móng đắp gel/bột chuyên nghiệp.</p>
          <div className="flex justify-between items-center text-sm">
            <span className="font-bold text-primary">450.000đ</span>
            <span className="material-symbols-outlined text-secondary text-sm" data-icon="arrow_forward">arrow_forward</span>
          </div>
        </div>
        <div className="bg-surface p-4 rounded-2xl shadow-sm border border-outline-variant/20 group">
          <div className="overflow-hidden rounded-xl mb-4">
            <img alt="Art Design" className="w-full aspect-square object-cover group-hover:scale-110 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDEU70Ep8QfBLg3jkzsTwQp3ha7bPJu3fKQuZphghGKO5D_jawlswHb2IonyMP90mSfifWPNLf_zjzdZsJJklCOMwAKtShkyiyO44Aw6oShqtmtMpfGucMBNdrgzas4-zFEzX_hRy_wslFe-U8t6gUXVLYR1MHjZKnRo_E00uo6P6s8aRiN3sSjb50NybQZtoON9aSb6-X6dPq_q9SIPpLzYwzHxhi_RdQnmPTf-fSDJym-4ODN4M8os6W1gWuXymscfOiWp65n_m56"/>
          </div>
          <h4 className="font-bold text-secondary mb-1">Art Design</h4>
          <p className="text-xs text-on-surface-variant mb-2">Thiết kế móng nghệ thuật theo yêu cầu.</p>
          <div className="flex justify-between items-center text-sm">
            <span className="font-bold text-primary">399.000đ</span>
            <span className="material-symbols-outlined text-secondary text-sm" data-icon="arrow_forward">arrow_forward</span>
          </div>
        </div>
      </div>
    </section>
  );
}
