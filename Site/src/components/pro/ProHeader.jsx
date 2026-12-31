// Title row of every /pro screen.
export default function ProHeader({ title, children, action }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
      <div>
        <h1 className="text-[28px] font-bold leading-[1.1] tracking-[-0.045em] md:text-[36px]">{title}</h1>
        <p className="mt-2 max-w-prose68 text-[15px] text-neutral-500">{children}</p>
      </div>
      {action}
    </div>
  );
}
