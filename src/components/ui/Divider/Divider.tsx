interface DividerProps {
  className?: string;
  color?: string;
}

export default function Divider({
  className,
  color = "bg-yellow",
}: DividerProps) {
  return (
    <div className={className}>
      <div className={`w-full h-0.5 ${color} opacity-40`} />
    </div>
  );
}
