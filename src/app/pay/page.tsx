import type { Metadata } from "next";
import Image from "next/image";
import localFont from "next/font/local";
import CopyUpi from "./CopyUpi";
import { QR_DOTS, QR_EYES, QR_SIZE } from "./qr";

// Self-hosted (Latin subset), so the page never depends on reaching Google Fonts.
const display = localFont({ src: "./fonts/bricolage.woff2", weight: "200 800" });
const body = localFont({
  src: [
    { path: "./fonts/lato-400.woff2", weight: "400" },
    { path: "./fonts/lato-700.woff2", weight: "700" },
  ],
});

const UPI_ID = "9434414677@slc";

export const metadata: Metadata = {
  title: "Pay Sagnik Sahoo",
  description: "Scan to pay with any UPI app.",
  // Carries a phone-number UPI ID, so keep it out of search results.
  robots: { index: false, follow: false },
};

// Layered, slightly turned squares behind the card.
const LAYERS = [
  "size-[1180px] rotate-[28deg] rounded-[260px] bg-[#f8f6ff]",
  "size-[920px] rotate-[18deg] rounded-[210px] bg-[#f0edff]",
  "size-[700px] rotate-[8deg] rounded-[160px] bg-[#e6e1ff]",
  "size-[540px] rotate-[3deg] rounded-[110px] bg-[#dad3ff]",
];

const pill =
  "inline-flex h-12 items-center justify-center rounded-full px-6 text-[15px] font-bold transition-transform duration-150 ease-out active:scale-[0.96]";

export default function Pay() {
  return (
    <main
      className={`${body.className} relative isolate flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-white px-5 py-10 text-center text-[#1e0026]`}
    >
      <div aria-hidden className="absolute inset-0 -z-10">
        {LAYERS.map((layer) => (
          <div key={layer} className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 ${layer}`} />
        ))}
      </div>

      <div className="fade-up-enter w-full max-w-[360px] rounded-[36px] bg-white px-7 py-8 shadow-[0_24px_60px_-28px_rgba(69,1,119,0.35)]">

        <h1 className={`${display.className} text-[34px] font-extrabold leading-none tracking-[-0.02em]`}>
          Scan to pay
        </h1>
        <p className="mt-2 text-[15px] text-[#1e0026]/60">Works with any UPI app</p>

        <div className="relative mx-auto mt-6 w-full max-w-[248px]">
          <svg viewBox={`0 0 ${QR_SIZE} ${QR_SIZE}`} className="block w-full" role="img" aria-label="UPI QR code">
            <path d={QR_DOTS} fill="#000" />
            {QR_EYES.map(([x, y]) => (
              <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
                <rect x="0.5" y="0.5" width="6" height="6" rx="1.8" fill="none" stroke="#000" />
                <rect x="2" y="2" width="3" height="3" rx="0.9" fill="#000" />
              </g>
            ))}
          </svg>
          <Image
            src="/apple-touch-icon.png"
            alt=""
            width={54}
            height={54}
            unoptimized
            className="absolute left-1/2 top-1/2 h-auto w-[22%] -translate-x-1/2 -translate-y-1/2 rounded-full shadow-[0_0_8px_rgba(0,0,0,0.12)]"
          />
        </div>

        <div className="mt-6 rounded-[20px] bg-[#f7f5ff] px-4 py-3">
          <p className="text-[16px] font-bold">SAGNIK SAHOO</p>
          <p className="mt-0.5 text-[14px] text-[#1e0026]/60">{UPI_ID}</p>
        </div>

        <div className="mt-4 flex flex-col gap-2">
          {/* Phones can't scan their own screen, so hand the same payload to an installed UPI app. */}
          <a href={`upi://pay?pa=${UPI_ID}&mode=02`} className={`${pill} !rounded-full bg-[#450177] text-white md:hidden`}>
            Pay with UPI app
          </a>
          <CopyUpi id={UPI_ID} className={`${pill} bg-[#f7f5ff] text-[#450177]`} />
        </div>
      </div>
    </main>
  );
}
