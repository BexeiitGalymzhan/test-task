import Logo from "../assets/circleLogo.svg?react";

export default function Navbar() {
  return (
    <div className="fixed top-0 left-0 w-full  z-50">
      <div className="mx-3 mt-4 px-15 py-1 flex justify-between items-center bg-white rounded-full">
        <Logo />

        <div className="flex gap-5">
          <div>О нас</div>
          <div>Услуги</div>
          <div>Проекты</div>
          <div>Шоу кейсы</div>
        </div>

        <div className="flex gap-5 ">
          <button className="rounded-full px-5 py-1 border-[1.4px]">rus</button>
          <button className="bg-orange-400 text-white px-5 py-1 rounded-full">
            Contact us
          </button>
        </div>
      </div>
    </div>
  );
}
