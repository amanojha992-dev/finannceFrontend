"use client";

type ButtonProps = {
  children: React.ReactNode;
  type?: "button" | "submit";
  variant?: "primary" | "secondary";
  loading?: boolean;
  disabled?: boolean;
  onClick?: () => void;
};

export default function Button({
  children,
  type = "button",
  variant = "secondary",
  loading = false,
  disabled = false,
  onClick,
}: ButtonProps) {
  const isDisabled = disabled || loading;

  const base =
    "px-4 py-2 rounded-md flex items-center justify-center gap-2 transition hover:cursor-pointer";

  const styles =
    variant === "primary"
      ? "bg-blue-600 text-white hover:bg-blue-700 "
      : "border border-gray-300 text-black hover:bg-red-500";

  const disabledStyles = "opacity-60 cursor-not-allowed";

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={isDisabled}
      className={`${base} ${styles} ${isDisabled ? disabledStyles : ""} `}
    >
      {loading && (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
      )}
      {children}
    </button>
  );
}
