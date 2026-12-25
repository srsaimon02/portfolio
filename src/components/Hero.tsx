import HeroScene from "./HeroScene";
import Intro from "./Intro";
import NavBar from "./NavBar";

export default function Hero() {
  return (
    <header className="relative min-h-svh overflow-hidden bg-paper">
      <HeroScene>
        <Intro light />
      </HeroScene>
      <NavBar />
      <Intro />
    </header>
  );
}
