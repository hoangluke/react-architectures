import "./input.css";

interface InputProps {
  type?: string;
  placeholder?: string;
  min?: number;
  max?: number;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

// Shared UI component - generic, reusable
export const Input = ({
  type = "text",
  min,
  max,
  placeholder,
  value,
  onChange,
}: InputProps) => {
  return (
    <input
      className="input"
      min={min}
      max={max}
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
    />
  );
};
