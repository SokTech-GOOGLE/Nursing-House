'use client';

import { useState } from 'react';

interface QuestionProps {
  question: string;
  options: string[];
  answer: string;
}

export default function Question({ question, options, answer }: QuestionProps) {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswerRevealed, setIsAnswerRevealed] = useState(false);

  const handleOptionClick = (option: string) => {
    setSelectedOption(option);
    setIsAnswerRevealed(true);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h4 className="text-xl font-semibold font-poppins mb-4">{question}</h4>
      <div className="grid grid-cols-1 gap-3">
        {options.map((option, index) => {
          const isCorrect = option === answer;
          const isSelected = selectedOption === option;
          let buttonClass = 'w-full text-left p-3 rounded-lg transition-colors duration-200 font-inter ';

          if (isAnswerRevealed) {
            if (isCorrect) {
              buttonClass += 'bg-green-200 text-green-800';
            } else if (isSelected) {
              buttonClass += 'bg-red-200 text-red-800';
            } else {
              buttonClass += 'bg-gray-100 text-gray-800';
            }
          } else {
            buttonClass += 'bg-gray-100 hover:bg-indigo-100 text-gray-800';
          }

          return (
            <button
              key={index}
              onClick={() => handleOptionClick(option)}
              className={buttonClass}
              disabled={isAnswerRevealed}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}
