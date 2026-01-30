import Logo from "../assets/saigak-logo.svg?react";
import Text from "../assets/text-logo.svg?react";

export default function MainCard() {
  return (
    <div className="w-full h-[98vh] bg-[#FAF100] flex justify-center items-center rounded-b-[40px]">
      <div className="flex flex-col items-center">
        <Logo />
        <Text />
      </div>
    </div>
  );
}
