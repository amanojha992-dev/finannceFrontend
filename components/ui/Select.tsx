"use client";

type SelectProps = {
  value: string;
  options: string[];
  placeholder?: string;
  required?: boolean;
  onChange: (value: string) => void;
};

export default function Select({
  value,
  options,
  placeholder = "Select option",
  required,
  onChange,
}: SelectProps) {
  return (
    <select
      value={value}
      required={required}
      onChange={(e) => onChange(e.target.value)}
      className="border border-gray-800 rounded-md px-3 py-2 w-full bg-white placeholder:text-gray-400 text-black"
    >
      <option value="" disabled>
        {placeholder}
      </option>

      {options.map((opt) => (
        <option key={opt} value={opt}>
          {opt}
        </option>
      ))}
    </select>
  );
}
