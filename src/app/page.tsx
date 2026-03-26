import HeadphoneScroll from '@/components/HeadphoneScroll';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#050505]">
      <Navbar />
      
      {/* 
        The HeadphoneScroll component controls the entire scroll experience.
        It has a height of 400vh to allow a long scroll duration.
      */}
      <div className="canvas-wrapper">
        <HeadphoneScroll />
      </div>
      
      <Footer />
    </main>
  );
}
