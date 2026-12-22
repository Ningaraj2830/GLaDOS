export default function Card({ children, className = '' }) {
  return (
    <div className={`bg-[#17171a] border border-[#26262b] rounded-xl p-5 ${className}`}>
      {children}
    </div>
  );
}

export function CardHeader({ children, className = '' }) {
  return (
    <div className={`flex items-center justify-between mb-4 ${className}`}>
      {children}
    </div>
  );
}

export function CardTitle({ children, className = '' }) {
  return (
    <h3 className={`text-lg font-semibold text-[#ffffff] ${className}`}>{children}</h3>
  );
}

export function CardContent({ children, className = '' }) {
  return <div className={`${className}`}>{children}</div>;
}

export function CardFooter({ children, className = '' }) {
  return (
    <div className={`mt-4 pt-4 border-t border-[#26262b] ${className}`}>
      {children}
    </div>
  );
}
