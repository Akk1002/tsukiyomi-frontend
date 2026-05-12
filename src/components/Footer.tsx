export default function Footer() {
    return (
        <footer className="bg-[#faf7f7] border-t border-gray-200 mt-20">
            <div className="max-w-6xl mx-auto px-6 py-14 grid md:grid-cols-2 gap-12">

                {/* LEFT */}
                <div>
                    <p className="text-xs tracking-[0.3em] text-[#460003] mb-3">
                        CONTACTS
                    </p>

                    <h2 className="text-3xl font-serif mb-4">
                        Напишите нам
                    </h2>

                    <p className="text-gray-500 max-w-md mb-8">
                        Забронировать стол, задать вопрос по меню или оформить предзаказ —
                        свяжитесь с нами удобным способом.
                    </p>

                    <div className="space-y-5 text-sm">
                        <div>
                            <p className="text-gray-400 text-xs mb-1">Телефон</p>
                            <p className="font-medium">+998 (00) 000-00-00</p>
                        </div>

                        <div>
                            <p className="text-gray-400 text-xs mb-1">Telegram</p>
                            <p className="text-[#460003]">@tsukiyomi</p>
                        </div>

                        <div>
                            <p className="text-gray-400 text-xs mb-1">Instagram</p>
                            <p className="text-[#460003]">@tsukiyomi</p>
                        </div>

                        <div>
                            <p className="text-gray-400 text-xs mb-1">Адрес</p>
                            <p>г. Ургенч</p>
                            <p className="text-gray-500">Вход со стороны главной улицы</p>
                        </div>
                    </div>
                </div>

                {/* RIGHT MAP */}
                <div>
                    <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm">
                        <iframe
                            src="https://yandex.ru/map-widget/v1/?ll=60.634162%2C41.555539&z=16&pt=60.634162,41.555539,pm2rdm"
                            width="100%"
                            height="350"
                            frameBorder="0"
                            allowFullScreen
                        />
                    </div>

                    <p className="text-gray-400 text-xs mt-4">
                        При заезде на машине вы можете припарковаться на соседней улице.
                    </p>
                </div>

            </div>

            {/* BOTTOM */}
            <div className="border-t border-gray-200">
                <div className="max-w-6xl mx-auto px-6 py-5 flex flex-col md:flex-row justify-between items-center gap-3 text-sm text-gray-500">

                    <p>© 2026 Tsukiyomi. Все права защищены.</p>

                    <div className="flex gap-5">
                        <a href="#" className="hover:text-[#460003]">Политика</a>
                        <a href="#" className="hover:text-[#460003]">Условия</a>
                    </div>

                </div>
            </div>
        </footer>

    );
}