
import React, { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// ✅ Default export so it renders in the preview
export default function CarouselDemo() {
  // Replace these with your images/content
  const slides = useMemo(
    () => [
      {
        id: 1,
        title: "Corporate parties",
        caption: "you must visit this place",
        img: "/people/g1.jpg",
      },
      {
        id: 2,
        title: "Freshy ambiance",
        caption: "sometimes went to alone ",
        img: "/people/g2.jpg",
      },
      {
        id: 3,
        title: "Enjoy with family",
        caption: "come with your family as well",
        img: "/people/g3.jpg",
      },
    ],
    []
  );

  const [index, setIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const containerRef = useRef(null);

  const goTo = (i) => setIndex((i + slides.length) % slides.length);
  const next = () => goTo(index + 1);
  const prev = () => goTo(index - 1);

  // Auto-play

  // Keyboard navigation (← →)
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index]);

  // Simple swipe (mouse/touch)
  const startX = useRef(0);
  const onPointerDown = (e) => {
    startX.current = e.clientX ?? e.touches?.[0]?.clientX ?? 0;
  };
  const onPointerUp = (e) => {
    const endX = e.clientX ?? e.changedTouches?.[0]?.clientX ?? 0;
    const dx = endX - startX.current;
    if (Math.abs(dx) > 40) {
      dx > 0 ? prev() : next();
    }
  };

  return (
    <div className="w-full h-screen/2 max-w-3xl mx-auto select-none mt-2 px-2  flex-col flex">
        <div className="h-[20vh] w-full flex items-center justify-center"> <h1 className="text-[30px]  md:text-[5vw]" style={{fontFamily:"head"}}>happy customers</h1></div>
      <div
        className="relative rounded-2xl overflow-hidden shadow-xl bg-black/5 mb-2 md:h-[60vh]"
        aria-roledescription="carousel"
        aria-label="Image carousel"
        ref={containerRef}
      >
        {/* Slides */}
        <div
          className="h-[340px] sm:h-[420px]"
          onMouseDown={onPointerDown}
          onMouseUp={onPointerUp}
          onTouchStart={onPointerDown}
          onTouchEnd={onPointerUp}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={slides[index].id}
              className="w-full h-full"
              initial={{ opacity: 0.6, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${slides.length}`}
            >
              <img
                src={slides[index].img}
                alt={slides[index].title}
                className="w-full h-full object-cover"
                draggable={false}
              />
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/60 to-transparent text-white">
                <h3 className="text-lg font-semibold drop-shadow-sm">{slides[index].title}</h3>
                <p className="text-sm opacity-90">{slides[index].caption}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between p-2 absolute top-0 gap-2">
          <button
            onClick={prev}
            aria-label="Previous slide"
            className="p-2 sm:p-3 rounded-full bg-white/80 hover:bg-white shadow-md backdrop-blur transition active:scale-95"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={next}
            aria-label="Next slide"
            className="p-2 sm:p-3 rounded-full bg-white/80 hover:bg-white shadow-md backdrop-blur transition active:scale-95"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Bottom bar */}
        <div className="absolute right-4 bottom-2 flex items-center justify-center gap-3">
        

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/90 shadow-md">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`h-2.5 w-2.5 rounded-full transition ${
                  i === index ? "scale-110 bg-black/90" : "bg-black/30 hover:bg-black/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>


      {/* Usage notes */}
     
    </div>
  );
}
