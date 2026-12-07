
import { asset } from "../lib/assets";

const LOGOS = [
  { src: "/media/logos-grey/elpazio-logo.png", name: "Elpazio", scale: 1.6 },
  { src: "/media/logos-grey/kadtech-logo.png", name: "Kadtech Solutions" },
  { src: "/media/logos-grey/space-spectrum-logo.png", name: "Space Spectrum" },
  { src: "/media/logos-grey/hubconnect-logo.png", name: "Hub Connect" },
  { src: "/media/logos-grey/geycci-logo.png", name: "Geycci Beauty & Spa" },
  { src: "/media/logos-grey/goodland-logo.png", name: "Goodland Xclusive" },
  { src: "/media/logos-grey/alabastore-logo.png", name: "AlabaStore" },
  { src: "/media/logos-grey/blo-logo.png", name: "Black Lives Online TV" },
  { src: "/media/logos-grey/zenit-chapel-logo.png", name: "Zenit Chapel International" },
  { src: "/media/logos-grey/danbridge-logo.png", name: "Danbridge Global Resources" },
  { src: "/media/logos-grey/ilink-on-logo.png", name: "iLink On" },
  { src: "/media/logos-grey/cheapmove-logo.png", name: "CheapMove.ng" },
  { src: "/media/logos-grey/up-mark-logo.png", name: "UP" },
  { src: "/media/logos-grey/piib-symbiotic-logo.png", name: "PIIB Symbiotic" },
  { src: "/media/logos-grey/bridge-icon-logo.png", name: "Client" },
];

function LogoChip({ logo }: { logo: (typeof LOGOS)[number] }) {
  return (
    <div
      title={logo.name}
      className="flex-shrink-0 w-40 h-24 sm:w-52 sm:h-28 flex items-center justify-center p-3"
    >
      <img
        src={asset(logo.src)}
        alt={logo.name}
        className="max-w-full max-h-full object-contain opacity-95 hover:opacity-100 transition-opacity duration-300"
        style={logo.scale ? { transform: `scale(${logo.scale})` } : undefined}
      />
    </div>
  );
}

export default function LogoCloud() {
  // Duplicate the logos for seamless infinite scrolling.
  const track = [...LOGOS, ...LOGOS];

  return (
    <section className="py-16 md:py-20 bg-white">
      <p className="text-center text-xs uppercase tracking-widest text-black/45 mb-10 px-5">
        Selected clients and organisations we've worked with
      </p>

      <div
        className="relative overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        }}
      >
        <div className="logo-marquee-track flex items-center gap-5 w-max">
          {track.map((logo, i) => (
            <LogoChip key={`${logo.name}-${i}`} logo={logo} />
          ))}
        </div>
      </div>
    </section>
  );
}
