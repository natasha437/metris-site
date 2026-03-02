"use client";

import Image from "next/image";
import { useState } from "react";

const heroImagePath = "/hero-background.png";

export function HeroImage() {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className="h-full w-full min-h-[320px] bg-neutral-900 sm:min-h-[400px] lg:min-h-[480px]"
        title="Add public/hero-background.png to show your image"
      />
    );
  }

  return (
    <div className="relative h-full w-full min-h-[320px] sm:min-h-[400px] lg:min-h-[480px]">
      <Image
        src={heroImagePath}
        alt="Metris workspace"
        fill
        className="object-cover"
        sizes="100vw"
        priority
        onError={() => setFailed(true)}
      />
    </div>
  );
}
