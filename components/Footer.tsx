export default function Footer() {
  return (
    <footer className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-palette-border bg-white px-[clamp(20px,6vw,72px)] py-3 text-center text-[13px] leading-normal text-palette-muted [direction:rtl] max-[720px]:flex-col max-[720px]:gap-1.5 max-[720px]:px-5">
      <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
        <span>
          تم بناء هذه الصفحة بواسطة{" "}
          <strong className="ms-1 inline-block rounded-full bg-palette-paleSage px-[9px] py-0.5 font-bold text-palette-ink">
            Nhyros
          </strong>
        </span>
        <span>حابب تعمل اشي مشابه؟ تواصل معي:</span>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
        <a
          className="whitespace-nowrap text-palette-medicalTeal no-underline hover:underline focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-palette-medicalTeal focus-visible:outline-offset-2"
          href="https://github.com/nhyros"
          target="_blank"
          rel="noreferrer"
        >
           <span dir="ltr">@nhyros</span> <span className='text-black'>:GitHub</span>
        </a>
        <a
          className="whitespace-nowrap text-palette-medicalTeal no-underline hover:underline focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-palette-medicalTeal focus-visible:outline-offset-2"
          href="mailto:nhyros@proton.me"
          dir="ltr"
        >
          <span className='text-black'>Email:</span> <span dir="ltr">nhyros@proton.me</span>
        </a>
      </div>
    </footer>
  );
}
