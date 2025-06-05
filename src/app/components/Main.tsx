'use client';

import Image from 'next/image';

const Hero = () => {
  return (
    <section className="relative w-full h-[50vh] overflow-hidden">
      <Image
        src="/main.jpg"
        alt="Hero"
        layout="fill"
        objectFit="cover"
        priority
      />
      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
        <h1 className="text-white text-3xl font-bold">Welcome to Coaching</h1>
      </div>
    </section>
  );
};

export default Hero;
