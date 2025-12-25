"use client";

type InputProps = {
  value: string;
  placeholder?: string;
  type?: string;
  min?: string | number;
  step?: string | number;
  required?: boolean;
  onChange: (value: string) => void;
};

export default function Input({
  value,
  placeholder,
  type = "text",
  min,
  step,
  required,
  onChange,
}: InputProps) {
  return (
    <input
      value={value}
      placeholder={placeholder}
      type={type}
      min={min}
      step={step}
      required={required}
      onChange={(e) => onChange(e.target.value)}
      className="border border-gray-800 rounded-md px-3 py-2 w-full placeholder:text-gray-400 text-black"
    />
  );
}
