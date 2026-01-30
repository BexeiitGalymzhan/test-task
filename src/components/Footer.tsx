import Logo from "../../public/circle-logo2.svg?react";

export default function Footer() {
  return (
    <div className="bg-[#AC8EEF] flex w-full h-[260px] justify-around  pt-15">
      <div className="w-80">
        <Logo className="relative left-[-10px]  w-38 h-14" />
        <p className="w-130">
          Circle Creative Buro – креативное бюро и рекламное агентство полного
          цикла в Алматы. Развиваем бренды в цифровом пространстве и за его
          пределами: стратегия, креатив, веб, моушн, интерьеры под ключ.
        </p>
      </div>
      <div>
        <h4 className="text-2xl font-bold pb-2">Контакты</h4>
        <div>
          <p>+7 708 268 69 82</p>
          <p>ул. Байзакова 280, Алматы</p>
          <p>info@circleburo.kz</p>
        </div>
      </div>
    </div>
  );
}
