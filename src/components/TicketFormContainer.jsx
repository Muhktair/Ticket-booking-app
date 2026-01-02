import React, { useState } from "react";

const TICKET_PRICES = { Free: 0, VIP: 50, VVIP: 150 };

export default function TicketFormContainer({ onNext }) {
  const [selected, setSelected] = useState("Free");
  const [qty, setQty] = useState(1);

  const saveAndNext = () => {
    const data = {
      event: {
        title: "Techember Fest ’25",
        location: "[Event Location]",
        datetime: "March 15, 2025 | 7:00 PM",
      },
      type: selected,
      price: TICKET_PRICES[selected],
      quantity: qty,
      createdAt: new Date().toISOString(),
      id: crypto.randomUUID?.() || String(Date.now()),
    };
    localStorage.setItem("ticketSelection", JSON.stringify(data));
    if (typeof onNext === "function") onNext();
  };

  const TicketBox = ({ label, sub, value }) => {
    const active = selected === value;
    return (
      <button
        type="button"
        onClick={() => setSelected(value)}
        className={`flex-1 min-w-[9rem] p-3 rounded-xl text-left border transition
        ${active ? "border-[#197686] ring-2 ring-[#197686]/40" : "border-[#197686]/40 hover:border-[#197686]"}
        bg-[#12464E]`}
      >
        <div className="text-[22px] font-semibold text-white">
          {value === "Free" ? "Free" : (value === "VIP" ? "$50" : "$150")}
        </div>
        <div className="text-sm uppercase text-[#FAFAFA]">{sub}</div>
        <div className="text-xs text-[#D9D9D9]">20/52</div>
      </button>
    );
  };

  return (
    <div className="max-w-[700px] w-full mt-10 bg-[#041E23] border border-[#0E464F] rounded-[40px] p-12 text-white mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-[28px] sm:text-[32px] font-jeju">Ticket Selection</h2>
        <span className="text-sm sm:text-base font-roboto text-[#FAFAFA]">Step 1/3</span>
      </div>
      <div className="w-full h-1 rounded bg-[#0E464F] mb-6">
        <div className="h-1 w-1/3 bg-[#24A0B5] rounded" />
      </div>

      {/* Card */}
      <div className="w-full rounded-[32px] border border-[#0E464F] bg-[#08252B] p-6 space-y-6">
        {/* Event info */}
        <div className="w-full p-6 rounded-2xl text-center border-2 border-[#07373F] backdrop-blur-[14px]
          bg-[radial-gradient(103.64%_57.39%_at_14.02%_32.06%,rgba(36,160,181,0.2)_0%,rgba(36,160,181,0)_100%),linear-gradient(0deg,rgba(10,12,17,0.1),rgba(10,12,17,0.1))]">
          <h3 className="text-[40px] sm:text-[56px] leading-none font-road text-[#FAFAFA]">
            Techember Fest ’25
          </h3>
          <p className="max-w-md mx-auto mt-2 text-sm text-[#FAFAFA]">
            Join us for an unforgettable experience at Techember Fest ’25! Secure your spot now.
          </p>
          <div className="mt-2 flex items-center justify-center gap-3 text-sm text-[#FAFAFA] flex-wrap">
            <span>📍 Lekki phase 3,Salvation Estate</span>
            <span className="opacity-50">||</span>
            <span>March 15, 2025 | 7:00 PM</span>
          </div>
        </div>

        <div className="h-1 rounded bg-[#07373F]" />

        {/* Select Ticket */}
        <div className="space-y-3">
          <h4 className="text-sm font-roboto text-[#FAFAFA]">Select Ticket Type:</h4>
          <div className="flex gap-3 flex-wrap">
            <TicketBox value="Free" sub="Regular Access" />
            <TicketBox value="VIP" sub="VIP Access" />
            <TicketBox value="VVIP" sub="VVIP Access" />
          </div>
        </div>

        {/* Quantity */}
        <div className="space-y-2">
          <label className="text-sm font-roboto text-[#FAFAFA]">Number of Tickets</label>
          <div className="w-full border border-[#07373F] rounded-lg px-3 py-2 bg-[#08252B]">
            <select
              value={qty}
              onChange={(e) => setQty(Number(e.target.value))}
              className="w-full bg-transparent text-[#FAFAFA] outline-none"
            >
              {Array.from({ length: 10 }, (_, i) => i + 1).map(n => (
                <option key={n} value={n} className="bg-[#08252B] text-[#FAFAFA]">{n}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-4">
          <button
            type="button"
            className="flex-1 h-12 border border-[#24A0B5] rounded-lg text-[#24A0B5] font-jeju hover:bg-[#24A0B5]/10 transition"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={saveAndNext}
            className="flex-1 h-12 bg-[#24A0B5] rounded-lg text-[#0A0C11] font-jeju hover:bg-[#1c8ca2] transition"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
