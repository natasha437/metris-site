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

export default function IntegrationsV2() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-[#0D0D0D] sm:text-4xl">
            Real-time data that stays in sync
          </h2>
          <p className="mt-4 text-base text-[#6B6B80] sm:text-lg">
            Connect your devices and systems to Metris to eliminate manual data entry and
            spreadsheets
          </p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-3 md:grid-cols-4">
          {integrations.map((name) => (
            <div
              key={name}
              className="flex items-center justify-center rounded-lg border border-[#E8E8EC] bg-white px-4 py-3 text-xs font-medium text-[#4A4A5A]"
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

