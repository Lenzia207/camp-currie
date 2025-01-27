import React from "react";

interface SidedParagraphProps {
    leftText: React.ReactNode;
    rightText?: string;
}

const SidedParagraph: React.FC<SidedParagraphProps> = ({ leftText, rightText }) => {

  return (
    <div className="flex flex-col md:flex-row gap-8 text-justify">
      <div className="flex-1">
        <p className=" text-lg text-gray-700 leading-relaxed">{leftText}</p>
      </div>
      <div className="flex-1">
        <p className="text-gray-700 leading-relaxed">{rightText}</p>
      </div>
    </div>
  );
};

export default SidedParagraph;