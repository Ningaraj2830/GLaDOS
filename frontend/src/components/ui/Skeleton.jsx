export default function Skeleton({ className = '', width = '100%', height = 16 }) {
  return (
    <div
      className={`animate-pulse bg-[#1e1e22] rounded ${className}`}
      style={{ width, height }}
    />
  );
}

export function SkeletonList({ count = 3, itemHeight = 90 }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="flex gap-3">
          <div className="w-12 h-12 animate-pulse bg-[#1e1e22] rounded-md" />
          <div className="flex-1 space-y-2">
            <Skeleton width="60%" height={12} />
            <Skeleton width="100%" height={12} />
            <Skeleton width="40%" height={10} />
          </div>
        </div>
      ))}
    </div>
  );
}
