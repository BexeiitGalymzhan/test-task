import bg from "../assets/content-bg.png";
import Card from "./shared/Card";
import bgVideo from "../assets/IMG_6657.mp4";

export default function ContentCard() {
  return (
    <div
      className="w-full h-1000 bg-no-repeat bg-center bg-cover rounded-t-[40px] flex flex-col gap-10"
      style={{
        backgroundImage: `url(${bg})`,
      }}
    >
      <div className="flex h-200 w-full py-10 px-20 justify-between">
        <div className="h-full w-full flex justify-center items-center">
          <Card padding="24" className="w-[845px] h-[316px]">
            <h3 className="text-5xl pt-5 pb-4">STEPPE COFFEE</h3>
            <p className="text-lg">
              Steppe Coffee – городской кофейный проект с сильным
              комьюнити-потенциалом и фокусом на живое общение. В рамках первого
              этапа мы пересобрали визуальный язык бренда, усилили характер и
              атмосферу Steppe Coffee, а также заложили единую логику для
              дальнейшего развития контента и коммуникаций. Это позволило бренду
              выглядеть цельно и узнаваемо во всех точках контакта с аудиторией.
            </p>
          </Card>
        </div>

        <Card className="w-[411px] h-[671px] overflow-hidden">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover "
          >
            <source src={bgVideo} type="video/mp4" />
          </video>
        </Card>
      </div>

      <div className="w-full h-150 flex gap-5 px-10">
        <div className="w-full  flex flex-col items-center gap-4">
          <h2 className="text-6xl">ДО</h2>
          <Card max>
            <img
              src="public/new-design.png"
              className="object-fit w-full h-full px-3 py-10"
            />
          </Card>
        </div>
        <div className="w-full flex flex-col items-center gap-4">
          <h2 className="text-6xl">ПОСЛЕ</h2>
          <Card max>
            <img
              src="public/old-design.png"
              className="object-fit w-full h-full px-3 py-10"
            />
          </Card>
        </div>
      </div>

      <div className="w-full h-170 flex gap-9 px-20">
        <Card
          withBorder={false}
          className="h-full w-[519px] shrink-0 overflow-hidden"
        >
          <img
            src="/hand-phone.png"
            className="w-full h-full object-cover"
            alt=""
          />
        </Card>

        <div className="flex flex-col gap-5 h-full flex-1">
          <Card padding="24" className="py-10 shrink-0">
            <p>
              После завершения этого этапа клиент перешел на пакет Cycle –
              формат ежемесячного сопровождения, в рамках которого мы продолжаем
              развивать проект, усиливать комьюнити и последовательно
              масштабировать коммуникацию на базе обновленного визуального и
              смыслового фундамента.
            </p>
          </Card>

          <Card padding="24" className="shrink-0">
            <p>
              Мы взяли на себя работу с контентом, визуальной подачей, печатными
              материалами и офлайн-активностями, а также участвовали в
              оформлении интерьера кофейни, чтобы пространство и коммуникация
              работали как единое целое.
            </p>
          </Card>

          <Card className="w-full flex-1 overflow-hidden">
            <img
              src="/steppe-1.png"
              className="w-full h-full object-cover"
              alt=""
            />
          </Card>
        </div>
      </div>

      <Card max withBorder={false} className="">
        <img src="/interier.png" className="h-[730px] w-full relative" />
        <img
          src="/ornament.png"
          className=" absolute z-100 top-0 w-full h-full object-fill"
        />
      </Card>

      <div className="flex w-full h-170 gap-5">
        <Card withBorder={false} max>
          <img src="/55.png" className="object-cover w-full h-full" />
        </Card>
        <Card withBorder={false} max>
          <img src="/file-007.png" className="object-cover w-full h-full" />
        </Card>
      </div>
    </div>
  );
}
