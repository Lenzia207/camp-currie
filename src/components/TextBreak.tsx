import React from 'react';

interface TextBreaksProps {
  text: string;
  breakPlaceholder?: string;
}

/**
 * This component takes a string and breaks it into multiple lines based on the breakPlaceholder "[BREAK]".
 * @param text 
 * @returns string with line breaks
 */
const TextBreak: React.FC<TextBreaksProps> = ({ text, breakPlaceholder = "[BREAK]" }) => {
  return (
    <>
      {text.split(breakPlaceholder).map((part, index) => (
        <React.Fragment key={index}>
          {part}
          {index < text.split(breakPlaceholder).length - 1 && <br />}
        </React.Fragment>
      ))}
    </>
  );
};

export default TextBreak;