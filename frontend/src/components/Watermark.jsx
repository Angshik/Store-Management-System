
export default function Watermark() {
  return (
    <div className="flex items-center justify-center py-16 select-none pointer-events-none">
      <div className="relative h-[320px] w-[320px] rounded-full border-[10px] border-sky-100 flex items-center justify-center opacity-70">
        <div className="absolute inset-3 rounded-full border-2 border-dashed border-sky-100" />
        <span className="text-sky-100 font-black text-6xl">P</span>
        <span className="absolute bottom-6 text-[10px] tracking-[0.3em] text-sky-100 font-bold">
          DURGAPUR PROJECTS LIMITED
        </span>
      </div>
    </div>
  );
}
