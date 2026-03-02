"use client";

import Image from "next/image";
import { useState } from "react";

const integrations = [
  "Argand Solutions",
  "ASL",
  "Juggle Energy",
  "AlsoEnergy",
  "Fox ESS",
  "Deepki",
  "Fronius",
  "Meteocontrol",
  "Passiv",
  "Huawei",
  "GreenPowerMonitor",
  "Solis",
  "MeterManage",
  "Microsoft Teams",
  "SMA",
  "Sinapsi",
  "Sage",
  "Slack",
  "SolaX Power",
  "SolarEdge",
  "Simpro",
  "Stark",
  "MeterOnline",
  "SunAccounts",
  "Sungrow",
  "Stripe",
  "Solar-Log",
  "Xero",
  "Solargis",
];

function logoSlug(name: string): string {
  return name.toLowerCase().replace(/\s+/g, "-");
}

function LogoCell({ name }: { name: string }) {
  const [imgFailed, setImgFailed] = useState(false);
  const src = `/logos/${logoSlug(name)}.png`;

  if (imgFailed) {
    return (
      <div className="flex h-[200px] w-[200px] items-center justify-center rounded-lg border border-neutral-200 bg-white px-4 text-sm font-medium text-neutral-600">
        {name}
      </div>
    );
  }

  return (
    <div className="relative flex h-[200px] w-[200px] items-center justify-center rounded-lg border border-neutral-200 bg-white px-4">
      <Image
        src={src}
        alt={name}
        width={180}
        height={180}
        className="max-h-[160px] max-w-[160px] object-contain"
        onError={() => setImgFailed(true)}
      />
    </div>
  );
}

export default function Integrations() {
  return (
    <section className="bg-neutral-50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
            Real-time data that stays in sync
          </h2>
          <p className="mt-4 text-lg text-neutral-600">
            Connect your devices and systems to Metris to eliminate manual data entry and
            spreadsheets
          </p>
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-center gap-8">
          {integrations.map((name) => (
            <LogoCell key={name} name={name} />
          ))}
        </div>
        <p className="mt-8 text-center">
          <a
            href="#"
            className="text-sm font-medium text-emerald-600 hover:text-emerald-700"
          >
            View all integrations →
          </a>
        </p>
      </div>
    </section>
  );
}
