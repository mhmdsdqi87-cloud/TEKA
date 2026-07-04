import Navbar from "./components/layout/Navbar";
import Hero from "./components/hero/Hero";

export default function Page() {
  return (
    <main className="bg-[#050505] text-white">
      <Navbar />
      <Hero />
    </main>
  );
}