import { Hero } from "@/components/features/home/Hero";
import { NewsTicker } from "@/components/features/home/NewsTicker";
import { Problem } from "@/components/features/home/Problem";
import { Features } from "@/components/features/home/Features";
import { Flow } from "@/components/features/home/Flow";
import { MenuDigest } from "@/components/features/home/MenuDigest";
import { Greeting } from "@/components/features/home/Greeting";
import { Access } from "@/components/features/home/Access";

export default function Home() {
  return (
    <>
      <Hero />
      <NewsTicker />
      <Problem />
      <Features />
      <Flow />
      <MenuDigest />
      <Greeting />
      <Access />
    </>
  );
}
