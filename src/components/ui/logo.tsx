import Image from "next/image";

const sizeMap = {
  sm: { icon: 28, text: "text-lg" },
  md: { icon: 36, text: "text-xl" },
  lg: { icon: 48, text: "text-3xl" },
} as const;

export function Logo({
  theme = "on-light",
  size = "md",
  className = "",
}: {
  /** Background this logo sits on — controls the "Profit" text color. */
  theme?: "on-light" | "on-dark";
  size?: keyof typeof sizeMap;
  className?: string;
}) {
  const { icon, text } = sizeMap[size];
  return (
    <span className={`inline-flex items-center gap-2 font-extrabold tracking-tight ${text} ${className}`}>
      <Image
        src="/assets/logo/profitflow-icon-mark.png"
        alt=""
        width={icon}
        height={icon}
        priority
        className="h-auto shrink-0 object-contain"
        style={{ width: icon, height: icon }}
      />
      <span className="flex items-baseline gap-1">
        <span className={theme === "on-light" ? "text-slate-900" : "text-white"}>Profit</span>
        <span className="bg-gradient-to-r from-sky-400 to-blue-700 bg-clip-text text-transparent">Flow</span>
      </span>
    </span>
  );
}
