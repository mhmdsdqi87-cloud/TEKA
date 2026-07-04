type ButtonProps = {
  children: React.ReactNode;
};

export default function Button({ children }: ButtonProps) {
  return (
    <button
      className="
      px-6
      py-3
      rounded-xl
      font-semibold
      transition-all
      duration-300
      bg-[var(--gold)]
      text-black
      hover:scale-105
      hover:shadow-[0_0_25px_rgba(212,175,55,0.45)]
      "
    >
      {children}
    </button>
  );
}