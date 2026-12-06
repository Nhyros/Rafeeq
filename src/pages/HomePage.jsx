import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <section className="max-w-[720px] self-center px-[clamp(24px,8vw,96px)] py-16 max-[720px]:min-h-[360px] max-[720px]:px-5 max-[720px]:py-12">
      <p className="mb-3 text-base font-bold text-palette-medicalTeal">صحتهم أمانة</p>
      <h1 className="m-0 text-[clamp(38px,6vw,64px)] leading-[1.25] tracking-[-1px] text-palette-ink">
        أهلًا بك في رفيق
      </h1>
      <p className="mb-8 mt-4 text-[clamp(17px,2vw,20px)] leading-[1.8] text-palette-muted max-[720px]:mb-6">
        نرافقك لتبقى صحة طفلك بخير
      </p>
      <p className="mb-8 mt-4 text-[clamp(17px,2vw,20px)] leading-[1.8] text-palette-muted max-[720px]:mb-6">
        ابدأ الآن
      </p>
      <Link to="/child/add">
      <button
        className="h-[52px] min-w-[156px] cursor-pointer rounded-[14px] border-0 bg-palette-medicalTeal text-[17px] font-extrabold text-white hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-palette-medicalTeal focus-visible:outline-offset-2"
        type="button"
      >
      أضف طفلك الاول
      </button>
    </Link>
    </section>
  );
}

export default HomePage;
