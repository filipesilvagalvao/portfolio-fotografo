import About_me from "@/components/about_me/About_me";
import Card_list from "@/components/card_list/Card_list";
import Range from "@/components/range/Range";
import Slider from "@/components/slider/Slider";

export default function Home() {
  return (
    <main>
      <Slider/>
      <About_me/>
      <Range/>
      <Card_list/>
    </main>
  );
}
