interface WelcomeDescriptionProps {
  title: string;
  description: string;
}

export default function WelcomeDescription({
  title,
  description,
}: WelcomeDescriptionProps) {
  return (
    <header className="text-center mb-12 space-y-8">
      <h1 className="font-italiana text-7xl">
        {title} 
      </h1>
      <p className="font-nunito text-2xl text-gray-800 mt-4">
        {description}
       
      </p>
    </header>
  );
}
