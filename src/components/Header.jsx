import { Heart } from "lucide-react";

function Header() {
  return (
    <header className="flex h-full items-center justify-between border-b border-palette-border bg-white px-[clamp(20px,6vw,72px)] max-[720px]:px-5">
      <div className="flex items-center gap-2">
        <div className="rounded-lg bg-palette-warmWhite p-2">
          <Heart className="text-palette-medicalTeal" aria-hidden="true" />
        </div>
        <span className="text-[22px] font-extrabold">رفيق</span>
      </div>
    </header>
  );
}

export default Header;
