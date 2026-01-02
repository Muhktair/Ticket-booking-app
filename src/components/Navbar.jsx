import React from 'react';

const Navbar = () => {
  return (
    <div className="flex justify-center pt-6">
      <nav className="w-[1200px] h-[76px] flex justify-between items-center px-4 py-[1px] border border-[#197686] rounded-[24px] bg-[#05252C]/40 backdrop-blur-md">
        {/* Left: Logo */}
        <div className="flex items-center gap-2 pl-4">
          <div className="w-[24px] h-[24px] border border-white rounded flex items-center justify-center text-white text-xs font-bold">
            🎟
          </div>
          <h1 className="text-white text-[30px] font-road">TICZ</h1>
        </div>

        {/* Center: Nav Links */}
        <div className="flex gap-[32px] text-[#FAFAFA] font-roboto text-[20px]">
          <span className="cursor-pointer">Events</span>
          <span className="cursor-pointer">My Tickets</span>
          <span className="cursor-pointer">About Project</span>
        </div>

        {/* Right: Button */}
        <button className="bg-white text-[#0A0C11] uppercase font-jeju text-[20px] px-6 py-2 rounded-[12px] font-semibold">
          My Tickets →
        </button>
      </nav>
    </div>
  );
};

export default Navbar;
