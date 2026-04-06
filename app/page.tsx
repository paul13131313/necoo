import Header from "@/components/Header";
import Feed from "@/components/Feed";
import BgmPlayer from "@/components/BgmPlayer";
import BgmToggle from "@/components/BgmToggle";

export default function Home() {
  return (
    <main className="min-h-screen bg-black" style={{ fontFamily: "'Trebuchet MS', 'Avenir', sans-serif" }}>
      <Header />
      <Feed />
      <BgmPlayer />
      <BgmToggle />
    </main>
  );
}
