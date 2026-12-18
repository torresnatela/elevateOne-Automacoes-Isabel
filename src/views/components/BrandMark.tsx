import Image from "next/image";

const SIZES = { pequeno: 30, normal: 44, grande: 120 } as const;

/** A logo da IGF: a cores no tema claro, branca no escuro (o CSS mostra a certa). */
export function BrandMark({ size = "normal" }: { size?: keyof typeof SIZES }) {
  const px = SIZES[size];
  return (
    <span className={size === "normal" ? "simbolo" : `simbolo ${size}`} aria-hidden="true">
      <Image className="logo-clara" src="/logo-igf.png" alt="" width={px} height={px} />
      <Image className="logo-escura" src="/logo-igf-branco.png" alt="" width={px} height={px} />
    </span>
  );
}
