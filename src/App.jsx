import React, { useState, useEffect, useRef } from "react";
import { motion as Motion, AnimatePresence } from "framer-motion";

// Assets
import panda1Gif from "./assets/panda1.gif";
import pandaGif from "./assets/panda.gif";
import quoteImg from "./assets/quote.jpg";
import romanticSong from "./assets/song.mp3";

import photo1 from "./assets/photo1.jpeg";
import photo2 from "./assets/photo2.jpeg";
import photo3 from "./assets/photo3.jpeg";
import photo4 from "./assets/photo4.jpeg";
import photo5 from "./assets/photo5.jpeg";

export default function App() {
  const [noCount, setNoCount] = useState(0);
  const [yesPressed, setYesPressed] = useState(false);
  const [orbitPhotos, setOrbitPhotos] = useState([]); 
  const [rotationAngle, setRotationAngle] = useState(0);
  const [rainType, setRainType] = useState("teddy");
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });

  const audioRef = useRef(null);
  const photos = [photo1, photo2, photo3, photo4, photo5];
  const texts = [
    "Are you sure? 🥺",
    "Look at us here... 💕",
    "This memory is gold 💖",
    "We look so perfect 😭",
    "Don't say no! 🥹❤️",
  ];

  const rainItems = { teddy: "🧸", rose: "🌹", flower: "🌸", heart: "❤️" };

  const handleNoClick = () => {
    if (noCount < photos.length) {
      const newPhoto = {
        id: Date.now(),
        src: photos[noCount],
        text: texts[noCount],
      };
      setOrbitPhotos((prev) => [...prev, newPhoto]);
    }

    setNoCount((prev) => {
      const newCount = prev + 1;
      if (newCount === 1) setRainType("rose");
      if (newCount === 2) setRainType("flower");
      if (newCount >= 3) setRainType("heart");
      return newCount;
    });
  };

  useEffect(() => {
    let requestRef;
    const animate = () => {
      setRotationAngle((prev) => (prev + 0.4) % 360); // Slightly slower for bigger images
      requestRef = requestAnimationFrame(animate);
    };
    requestRef = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(requestRef);
  }, []);

  const [rain, setRain] = useState([]);
  useEffect(() => {
    const generated = [...Array(30)].map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      size: Math.random() * 20 + 20,
      duration: Math.random() * 3 + 4,
    }));
    setRain(generated);
  }, [rainType]);

  useEffect(() => {
    const playMusic = () => { if (audioRef.current) audioRef.current.play().catch(() => {}); };
    document.addEventListener("click", playMusic);
    return () => document.removeEventListener("click", playMusic);
  }, []);

  useEffect(() => {
    if (noCount < photos.length) return;
    const interval = setInterval(() => {
      setNoPosition({
        x: Math.random() * 400 - 200,
        y: Math.random() * 300 - 150,
      });
    }, 450);
    return () => clearInterval(interval);
  }, [noCount]);

  return (
    <div className="relative h-screen w-full flex items-center justify-center bg-gradient-to-br from-[#ffdee9] via-[#ffafbd] to-[#feb47b] overflow-hidden font-sans">
      <audio ref={audioRef} src={romanticSong} loop />

      {/* --- Background Rain --- */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <AnimatePresence>
          {rain.map((item) => (
            <Motion.div
              key={`${rainType}-${item.id}`}
              initial={{ y: -100, opacity: 0 }}
              animate={{ y: 1000, opacity: [0, 1, 1, 0] }}
              transition={{ duration: item.duration, delay: item.delay, repeat: Infinity, ease: "linear" }}
              className="absolute"
              style={{ left: `${item.left}%`, fontSize: `${item.size}px` }}
            >
              {rainItems[rainType]}
            </Motion.div>
          ))}
        </AnimatePresence>
      </div>

      {yesPressed ? (
        <Motion.div 
          initial={{ opacity: 0, scale: 0.9 }} 
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col md:flex-row w-[95%] max-w-6xl h-[85vh] items-center justify-center bg-white/40 backdrop-blur-xl rounded-[40px] shadow-2xl border border-white/50 z-[100] p-8"
        >
          <div className="flex flex-col items-center justify-center w-full md:w-1/2 space-y-6">
            <Motion.img animate={{ y: [0, -20, 0], rotate: [0, 5, -5, 0] }} transition={{ repeat: Infinity, duration: 3 }} src={pandaGif} className="w-72 md:w-96 rounded-3xl" />
            <h1 className="text-6xl font-black text-rose-600 text-center">Yay! Best Choice! ❤️</h1>
          </div>
          <div className="hidden md:flex items-center justify-center w-1/2 p-4">
             <img src={quoteImg} alt="Quote" className="w-full rounded-2xl shadow-2xl rotate-3" />
          </div>
        </Motion.div>
      ) : (
        <div className="relative flex items-center justify-center w-full h-full">
          
          {/* --- 🎡 ENLARGED ROTATING ORBIT --- */}
          {orbitPhotos.map((photo, index) => {
            const total = orbitPhotos.length;
            const angleOffset = (index * (360 / total)) + rotationAngle;
            
            // Increased radius and size
            const radius = window.innerWidth < 768 ? 200 : 380; 
            const x = Math.cos((angleOffset * Math.PI) / 180) * radius;
            const y = Math.sin((angleOffset * Math.PI) / 180) * radius;

            return (
              <Motion.div
                key={photo.id}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ 
                    opacity: 1, 
                    scale: [1, 1.05, 1], // Gentle pulsing
                    x, 
                    y,
                    rotate: angleOffset / 10 // Subtle tilt based on position
                }}
                transition={{
                    scale: { repeat: Infinity, duration: 2, ease: "easeInOut" }
                }}
                className="absolute z-40 bg-white p-3 rounded-2xl shadow-2xl border-[10px] border-white w-44 md:w-60"
              >
                <img src={photo.src} alt="Memory" className="w-full h-32 md:h-44 object-cover rounded-xl" />
                <p className="text-xs md:text-sm text-rose-500 font-bold text-center mt-2 italic leading-tight px-1">
                  "{photo.text}"
                </p>
              </Motion.div>
            );
          })}

          {/* --- Main Center Card --- */}
          <Motion.div 
            className="z-50 flex flex-col items-center bg-white/40 backdrop-blur-md p-10 rounded-[50px] border border-white/50 shadow-2xl max-w-md w-full"
          >
            <Motion.img whileHover={{ scale: 1.1 }} src={panda1Gif} className="h-48 drop-shadow-2xl" />

            <h1 className="text-3xl font-black text-rose-600 my-6 text-center leading-tight">
              Will you be my <br/>
              <span className="text-5xl text-rose-500 drop-shadow-sm">Valentine? 💖</span>
            </h1>

            <div className="flex gap-6 mt-4 relative items-center justify-center w-full">
              <Motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="bg-green-500 text-white text-2xl font-black py-5 px-12 rounded-2xl shadow-[0_10px_0_rgb(21,128,61)]"
                onClick={() => setYesPressed(true)}
              >
                YES! 💚
              </Motion.button>

              <Motion.button
                animate={noCount >= photos.length ? noPosition : {}}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                onClick={handleNoClick}
                className="bg-rose-500 text-white font-bold py-5 px-10 rounded-2xl shadow-[0_10px_0_rgb(159,18,57)]"
              >
                No 🥺
              </Motion.button>
            </div>
          </Motion.div>
        </div>
      )}
    </div>
  );
}