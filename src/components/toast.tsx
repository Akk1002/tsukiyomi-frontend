type ToastProps = {
  message: string;
  type?: "success" | "error";
};

export default function Toast({ message, type = "success" }: ToastProps) {
  if (!message) return null;

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      <div
        className={
          type === "error"
            ? "rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white shadow-lg"
            : "rounded-xl bg-[#460003] px-5 py-3 text-sm font-semibold text-white shadow-lg"
        }
      >
        {type === "success" ? "✔ " : "⚠ "}
        {message}
      </div>
    </div>
  );
}