interface OptionCardProps {
  title: string;
  description: string;
  bulletList: React.ReactNode[];
}

export function OptionCard({
  title,
  description,
  bulletList,
}: OptionCardProps) {
  return (
    <div className="bg-white title-md text-center min-h-[480px] rounded-2xl shadow-md w-full max-w-none">
      <h2 className="py-5 bg-primary text-white items-center rounded-t-2xl">
        {title}
      </h2>

      <div className="px-2 py-6 lg:px-6 lg:py-10 flex flex-col h-full">
        <p className="paragraph-sm lg:paragraph px-2 lg:px-0 text-black text-start lg:text-justify mb-8 lg:mb-14 whitespace-pre-line">
          {description}
        </p>
        {bulletList && bulletList.length > 0 && (
          <ul className="list-disc text-left marker:text-primary pl-5 w-full">
            {bulletList.map((item, index) => (
              <li
                key={index}
                className="paragraph-sm lg:paragraph text-black [&>*]:mt-3 relative pl-2 mb-4 w-full"
              >
                <span className="break-normal w-full">{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
