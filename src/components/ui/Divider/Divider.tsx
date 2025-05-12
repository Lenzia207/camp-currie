interface DividerProps {
  className?: string;
}

export default function Divider({ className }: DividerProps) {
  return (
    <div className={className}>
      <div className="w-full h-0.5 bg-yellow" />
    </div>
  );
}
