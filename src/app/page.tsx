import Header from '@/components/Header';
import Intro from '@/components/Intro';
import Work from '@/components/Work';
import Stack from '@/components/Stack';
import Contact from '@/components/Contact';
import FlowerField from '@/components/FlowerField';

export default function Home() {
  return (
    <>
      <a href="#work" className="skip">
        Skip to work
      </a>
      <Header />
      <main id="top" className="flex-1">
        <Intro />
        <Work />
        <Stack />
        <Contact />
      </main>
      <FlowerField />
    </>
  );
}
