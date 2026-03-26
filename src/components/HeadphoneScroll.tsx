'use client';

import { useScroll, useTransform, motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

export default function HeadphoneScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [imagesLoaded, setImagesLoaded] = useState(false);

  // We have 120 frames in public/headphone-sequence
  const frameCount = 120;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Map 0 -> 1 progress to 1 -> 120 frames
  const frameIndex = useTransform(scrollYProgress, [0, 1], [1, 120]);

  useEffect(() => {
    // Preload images in parallel
    const loadImages = async () => {
      const promises = [];
      for (let i = 1; i <= frameCount; i++) {
        const frameNum = String(i).padStart(3, '0');
        const src = `/headphone-sequence/ezgif-frame-${frameNum}.jpg`;
        promises.push(
          new Promise<HTMLImageElement>((resolve) => {
            const img = new Image();
            img.src = src;
            img.onload = () => resolve(img);
            img.onerror = () => resolve(img); // return image anyway to avoid unhandled rejection
          })
        );
      }
      const imgs = await Promise.all(promises);
      setImages(imgs);
      setImagesLoaded(true);
    };

    loadImages();
  }, [frameCount]);

  useEffect(() => {
    if (!imagesLoaded || !canvasRef.current || images.length === 0) return;

    const render = (index: number) => {
      const safeIndex = Math.min(Math.max(1, index), frameCount);
      if (images[safeIndex - 1]) {
        const ctx = canvasRef.current!.getContext('2d');
        if (ctx) {
          const canvas = canvasRef.current!;
          const img = images[safeIndex - 1];
          
          canvas.width = window.innerWidth;
          canvas.height = window.innerHeight;

          // Scale to "contain" fit to handle mobile and desktop dynamically
          const ratio = Math.min(canvas.width / img.width, canvas.height / img.height);
          const drawWidth = img.width * ratio;
          const drawHeight = img.height * ratio;
          const offsetX = (canvas.width - drawWidth) / 2;
          const offsetY = (canvas.height - drawHeight) / 2;

          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
        }
      }
    };

    // Render first frame immediately once loaded
    render(1);

    // Re-render on scroll
    const unsubscribe = frameIndex.onChange((latest) => {
      const currentFrame = Math.round(latest);
      render(currentFrame);
    });

    const handleResize = () => {
      const currentFrame = Math.round(frameIndex.get());
      render(currentFrame);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      unsubscribe();
      window.removeEventListener('resize', handleResize);
    };
  }, [images, imagesLoaded, frameIndex, frameCount]);

  return (
    <div ref={containerRef} className="relative w-full h-[400vh]">
      <div className="sticky top-0 h-[100dvh] w-full flex items-center justify-center overflow-hidden">
        {!imagesLoaded && (
          <div className="absolute inset-0 flex items-center justify-center z-50">
            <div className="w-10 h-10 border-4 border-white/20 border-t-white rounded-full animate-spin" />
            <span className="ml-4 text-white/60 tracking-widest text-sm uppercase">Loading sequence...</span>
          </div>
        )}
        
        <canvas ref={canvasRef} className="w-full h-full" />
        
        {/* Texts Overlays (The Story) */}
        {/* 0% Scroll: "Zenith X. Pure Sound." */}
        <motion.div 
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          style={{
            opacity: useTransform(scrollYProgress, [0, 0.1, 0.15], [1, 1, 0])
          }}
        >
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white/90 drop-shadow-lg">
            Zenith X. Pure Sound.
          </h1>
        </motion.div>

        {/* 30% Scroll: "Precision Engineering." */}
        <motion.div 
          className="absolute inset-0 flex items-center justify-start md:pl-32 pl-8 pointer-events-none"
          style={{
            opacity: useTransform(scrollYProgress, [0.15, 0.25, 0.4, 0.5], [0, 1, 1, 0]),
            y: useTransform(scrollYProgress, [0.15, 0.25], [50, 0])
          }}
        >
          <h2 className="text-4xl md:text-6xl font-semibold tracking-tight text-white/90 max-w-sm drop-shadow-lg">
            Precision Engineering.
          </h2>
        </motion.div>

        {/* 60% Scroll: "Titanium Drivers." */}
        <motion.div 
          className="absolute inset-0 flex items-center justify-end md:pr-32 pr-8 pointer-events-none"
          style={{
            opacity: useTransform(scrollYProgress, [0.5, 0.6, 0.75, 0.85], [0, 1, 1, 0]),
            y: useTransform(scrollYProgress, [0.5, 0.6], [50, 0])
          }}
        >
          <h2 className="text-4xl md:text-6xl font-semibold tracking-tight text-white/90 max-w-sm text-right drop-shadow-lg">
            Titanium Drivers.
          </h2>
        </motion.div>

        {/* 90% Scroll: "Hear Everything." */}
        <motion.div 
          className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
          style={{
            opacity: useTransform(scrollYProgress, [0.85, 0.95, 1], [0, 1, 1]),
            scale: useTransform(scrollYProgress, [0.85, 1], [0.9, 1])
          }}
        >
          <h2 className="text-5xl md:text-7xl font-bold tracking-tight text-white/90 mb-8 drop-shadow-lg">
            Hear Everything.
          </h2>
          <button className="px-10 py-4 bg-white text-black font-semibold rounded-full hover:scale-105 transition-transform tracking-wide pointer-events-auto shadow-2xl">
            Pre-order Now
          </button>
        </motion.div>

      </div>
    </div>
  );
}
