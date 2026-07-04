export default function SearchBar() {
  return (
    <div className="mt-10 w-full max-w-2xl">
      <div className="flex items-center rounded-2xl border border-neutral-800 bg-[#111111] px-5 py-4 shadow-lg transition focus-within:border-[var(--gold)]">

        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="mr-3 h-6 w-6 text-gray-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-4.35-4.35M11 18a7 7 0 100-14 7 7 0 000 14z"
          />
        </svg>

        <input
          type="text"
          placeholder="Search Bitcoin, Ethereum, Solana..."
          className="w-full bg-transparent text-white outline-none placeholder:text-gray-500"
        />
      </div>
    </div>
  );
}