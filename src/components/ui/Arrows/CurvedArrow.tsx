export default function CurvedArrow({}) {
  return (
    <svg
      viewBox="0 0 600 80"
      className="min-w-64 text-black"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      transform="rotate(20)"
    >
      <path
        d="M0,20 C100,60 200,40 250,20"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
        markerEnd="url(#arrowhead)"
      />
      <defs>
        <marker
          id="arrowhead"
          markerWidth="10"
          markerHeight="7"
          refX="9"
          refY="3.5"
          orient="auto"
        >
          <polygon points="0 0, 10 3.5, 0 7" fill="currentColor" />
        </marker>
      </defs>
    </svg>
  );
}