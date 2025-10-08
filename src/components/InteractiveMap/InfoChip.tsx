interface InfoChipProps {
  x: number;
  y: number;
  title: string;
}

/**
 * InfoChip component to display a tooltip with information.
 * @param x - X position of the tooltip
 * @param y - Y position of the tooltip
 * @param title - Title to display in info box
 * @returns JSX element for the tooltip
 */
export default function InfoChip({ x, y, title }: InfoChipProps) {
  return (
    // Tooltip via foreignObject
    <foreignObject x={x} y={y} width={150} height={100}>
      <div className="bg-white text-center text-black title-md-sm p-2 rounded-lg border">
        {title}
      </div>
    </foreignObject>
  );
}
