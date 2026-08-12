
export default function Logo() {
  return (
    <div className="h-[70px] w-full bg-white flex items-center justify-center overflow-hidden relative shrink-0">
      <div
        className="absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage:
            "linear-gradient(#999 1px, transparent 1px), linear-gradient(90deg, #999 1px, transparent 1px)",
          backgroundSize: "6px 6px",
        }}
      />
      <span
        className="relative italic font-semibold text-[26px] leading-none select-none"
        style={{
          fontFamily: "'Brush Script MT', 'Segoe Script', cursive",
          color: "#3b2fa0",
        }}
      >
        Data Core
      </span>
    </div>
  );
}
