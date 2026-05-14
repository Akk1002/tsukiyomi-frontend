import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#f8f8f8] text-gray-900">
      <section className="mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-6 text-center">
        <p className="mb-3 text-sm font-semibold tracking-[0.3em] text-[#460003]">
          404
        </p>

        <h1 className="text-4xl font-bold md:text-6xl">
          Страница не найдена
        </h1>

        <p className="mt-4 max-w-md text-gray-500">
          Возможно, страница была удалена или вы перешли по неправильной ссылке.
        </p>

        <Link
          href="/"
          className="mt-8 rounded-xl bg-[#460003] px-8 py-3 font-semibold text-white transition hover:opacity-90"
        >
          Вернуться на главную
        </Link>
      </section>
    </main>
  );
}