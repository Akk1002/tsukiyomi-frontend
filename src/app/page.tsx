import Navbar from "@/components/Header";
import Image from "next/image";
import { popularItems } from "@/data/menu";

export default function Home() {
  return (
    <main className="bg-[#f8f8f8] text-gray-900">
      <Navbar></Navbar>
      {/* HERO */}
      <section className="max-w-6xl mx-auto px-6 pt-32 pb-16 grid md:grid-cols-2 gap-10 items-center">
        {/* LEFT */}
        <div>
          <p className="text-sm text-[#460003] font-semibold mb-2">
            ДОСТАВКА СУШИ
          </p>

          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Наслаждайся вкусными <br />
            <span className="text-[#460003]">суши</span> в своей жизни
          </h1>

          <p className="text-gray-500 mt-4 max-w-md">
            Добавь немного вкуса в свой день и попробуй лучшие роллы прямо сейчас
          </p>

          <button className="mt-6 bg-[#460003] text-white px-6 py-3 rounded-lg shadow hover:bg-red-600 transition">
            Заказать сейчас
          </button>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex justify-center">
          <Image
            src="/sushi_main.jpg"
            alt="sushi"
            width={350}
            height={350}
            className="rounded-full shadow-lg"
          />
        </div>
      </section>

      {/* BEST SELLER */}

      <section className="max-w-6xl mx-auto px-6 py-10">
        <p className="text-center text-[#460003] font-semibold">МЕНЮ</p>

        <h2 className="text-center text-3xl font-bold mb-10">
          Наши хиты
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {popularItems.map((item) => (
            <div
              key={item.id}
              className="bg-white p-4 rounded-xl shadow transition hover:shadow-md"
            >
              <img src={item.image} className="rounded-lg" />

              <h3 className="mt-3 font-semibold">{item.name}</h3>

              <p className="text-gray-500 text-sm">
                {item.desc}
              </p>

              <div className="flex justify-between items-center mt-3">
                <span className="font-bold text-[#460003]">
                  {item.price.toLocaleString("ru-RU")} сум
                </span>

                <button className="bg-[#460003] text-white px-3 py-1 rounded hover:opacity-90">
                  Заказать
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT IMAGES */}
        <div className="relative flex justify-center">

          {/* большая картинка */}
          <img
            src="/sushi-about-1.jpg"
            className="w-[300px] h-[400px] object-cover rounded-xl"
          />

          {/* маленькая картинка */}
          <img
            src="/sushi-about-2.jpg"
            className="absolute bottom-[-30px] left-[-30px] w-[200px] h-[200px] object-cover rounded-xl shadow-lg"
          />

          {/* декоративные точки */}
          <div className="absolute right-[-40px] top-20 grid grid-cols-5 gap-2">
            {Array.from({ length: 25 }).map((_, i) => (
              <div
                key={i}
                className="w-1.5 h-1.5 bg-[#460003]/40 rounded-full"
              />
            ))}
          </div>
        </div>

        {/* RIGHT TEXT */}
        <div>
          <p className="text-sm text-gray-400 mb-2">О нас</p>

          <h2 className="text-3xl md:text-4xl font-bold leading-tight">
            Мы создаём лучшие суши
            <br />
            для настоящих ценителей
          </h2>

          <p className="text-gray-500 mt-4">
            Свежие ингредиенты, авторские рецепты и внимание к каждой детали.
            Мы объединяем традиции японской кухни и современный подход,
            чтобы подарить вам незабываемый вкус.
          </p>

          {/* LIST */}
          <div className="mt-6 space-y-3">

            <div className="flex items-center gap-3">
              <div className="w-5 h-5 flex items-center justify-center bg-[#460003] text-white text-xs rounded">
                ✓
              </div>
              <span>Свежие ингредиенты каждый день</span>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-5 h-5 flex items-center justify-center bg-[#460003] text-white text-xs rounded">
                ✓
              </div>
              <span>Опытные суши-мастера</span>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-5 h-5 flex items-center justify-center bg-[#460003] text-white text-xs rounded">
                ✓
              </div>
              <span>Большой выбор роллов и сетов</span>
            </div>

          </div>
        </div>

      </section>
      <section className="bg-white text-gray-900 px-6 py-20">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-start">

          {/* LEFT */}
          <div>
            <p className="text-xs tracking-[0.35em] text-[#460003]/60 mb-3">
              CONTACTS
            </p>

            <h2 className="text-4xl md:text-5xl font-serif mb-5">
              Напишите нам
            </h2>

            <p className="text-gray-500 max-w-md mb-8">
              Забронировать стол, задать вопрос по меню или оформить предзаказ —
              свяжитесь с нами удобным способом.
            </p>

            <div className="space-y-5 text-sm">
              <div>
                <p className="text-xs tracking-[0.25em] text-gray-400 mb-1">
                  Номер телефона
                </p>
                <p className="font-medium">+998 (00) 000-00-00</p>
              </div>

              <div>
                <p className="text-xs tracking-[0.25em] text-gray-400 mb-1">
                  Телеграм
                </p>
                <p className="text-[#460003]">@tsukiyomi</p>
              </div>

              <div>
                <p className="text-xs tracking-[0.25em] text-gray-400 mb-1">
                  INSTAGRAM
                </p>
                <p className="text-[#460003]">@tsukiyomi</p>
              </div>

              <div>
                <p className="text-xs tracking-[0.25em] text-gray-400 mb-1">
                  Адресс
                </p>
                <p>г. Ургенч</p>
                <p className="text-gray-500">Вход со стороны главной улицы</p>
              </div>
            </div>

            {/* FORM */}
            {/* <form className="mt-8 max-w-md">
        <div className="grid grid-cols-2 gap-3 mb-3">
          <input
            placeholder="Ваше имя"
            className="bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#460003]"
          />

          <input
            placeholder="Телефон"
            className="bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#460003]"
          />
        </div>

        <textarea
          placeholder="Ваше сообщение"
          rows={4}
          className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none resize-none focus:border-[#460003]"
        />

        <button
          type="button"
          className="mt-4 bg-[#460003] text-white px-8 py-3 rounded-full text-xs tracking-[0.25em] hover:opacity-90 transition"
        >
          ОТПРАВИТЬ
        </button>
      </form> */}
          </div>

          {/* RIGHT MAP */}
          <div>
            <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-md">
              <iframe
                src="https://yandex.ru/map-widget/v1/?ll=69.240562%2C41.311081&z=15"
                width="100%"
                height="320"
                frameBorder="0"
                allowFullScreen
                className="w-full"
              />
            </div>

            <p className="text-gray-400 text-xs mt-5 max-w-lg">
              При заезде на машине вы можете припарковаться на соседней улице.
              Для частных мероприятий напишите нам заранее.
            </p>
          </div>

        </div>
      </section>
    </main>
  );
}