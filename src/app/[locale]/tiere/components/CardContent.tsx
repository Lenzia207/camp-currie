interface CardContentProps {
  icon: string;
  name: string;
  description: string;
  price: string;
}

export default function CardContent({
  icon,
  name,
  description,
  price,
}: CardContentProps) {
  return (
    <div className="flex flex-col items-start justify-start justify-items-start gap-2">
      <p className="text-2xl">{icon}</p>
      <p className="title-annie-md">{name}</p>
      <p className="paragraph-light">{description}</p>
      <p className="paragraph-light">{price}</p>
    </div>
  );
}
