import React from "react";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement>;

export default function Button({ className = "", ...props }: Props) {
  return (
    <button
      {...props}
      className={`rounded-2xl bg-white text-black px-4 py-2 font-medium hover:scale-[1.02] transition ${className}`}
    />
  );
}