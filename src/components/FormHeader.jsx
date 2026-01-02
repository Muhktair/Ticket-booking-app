import React from 'react';

const FormHeader = () => {
  return (
    <div className="flex flex-col w-full gap-4">
      <div className="flex justify-between items-center w-full">
        <h2 className="text-[32px] font-normal font-['JejuMyeongjo'] leading-none text-white">
          Ticket Selection
        </h2>
        <span className="text-[16px] font-normal font-['Roboto'] leading-[150%] text-[#FAFAFA]">
          Step 1/3
        </span>
      </div>
      <div className="w-[604px] h-[4px] rounded-[5px] bg-[#0E464F] relative">
        <div className="absolute top-0 left-0 h-[4px] w-[232px] bg-[#24A0B5] rounded-[5px]" />
      </div>
    </div>
  );
};

export default FormHeader;

