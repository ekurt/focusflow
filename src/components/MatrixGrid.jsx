export default function MatrixGrid({ children }) {
  return (
    <div className="relative w-full h-[400px] border rounded-lg bg-gray-50">
      {/* Y axis label */}
      <span className="absolute -left-6 top-1/2 -rotate-90 text-xs text-gray-500">
        Impact
      </span>

      {/* X axis label */}
      <span className="absolute left-1/2 -bottom-6 text-xs text-gray-500">
        Effort
      </span>

      {/* Grid lines */}
      <div className="absolute inset-0 grid grid-cols-2 grid-rows-2">
        <div className="border-r border-b" />
        <div className="border-b" />
        <div className="border-r" />
        <div />
      </div>

      {/* Content */}
      <div className="absolute inset-0">{children}</div>
    </div>
  );
}
