import React, { useEffect, useMemo, useRef, useState } from "react";
import * as htmlToImage from "html-to-image";

export default function BookedTicket() {
  const [selection, setSelection] = useState(null);
  const [attendee, setAttendee] = useState(null);
  const ticketRef = useRef(null);

  useEffect(() => {
    const s = localStorage.getItem("ticketSelection");
    const a = localStorage.getItem("ticketAttendee");
    setSelection(s ? JSON.parse(s) : null);
    setAttendee(a ? JSON.parse(a) : null);
  }, []);

  const total = useMemo(() => {
    if (!selection) return 0;
    return Number(selection.price || 0) * Number(selection.quantity || 1);
  }, [selection]);

  const downloadPNG = async () => {
    if (!ticketRef.current) return;
    const dataUrl = await htmlToImage.toPng(ticketRef.current, { pixelRatio: 2 });
    const link = document.createElement("a");
    link.download = `ticket-${selection?.id || "download"}.png`;
    link.href = dataUrl;
    link.click();
  };

  if (!selection || !attendee) {
    return (
      <div className="max-w-[700px] w-full mt-10 mx-auto text-center text-white">
        <div className="bg-[#041E23] border border-[#0E464F] rounded-[40px] p-12">
          <p className="text-[#FAFAFA]">No booked ticket found. Please complete the form first.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[700px] w-full mt-10 bg-[#041E23] border border-[#0E464F] rounded-[40px] p-12 text-white mx-auto">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-[28px] sm:text-[32px] font-jeju">Your Ticket</h2>
        <span className="text-sm sm:text-base font-roboto text-[#FAFAFA]">Step 3/3</span>
      </div>
      <div className="w-full h-1 rounded bg-[#0E464F] mb-6">
        <div className="h-1 w-full bg-[#24A0B5] rounded" />
      </div>

      <div className="w-full rounded-[32px] border border-[#0E464F] bg-[#08252B] p-6 space-y-5">
        {/* Ticket body to export */}
        <div ref={ticketRef} className="rounded-2xl p-6 border-2 border-[#07373F] bg-[#0b2e35]">
          <div className="flex items-center gap-4">
            {attendee.photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={attendee.photo}
                alt="Attendee"
                className="w-20 h-20 rounded-xl object-cover border border-[#197686]"
              />
            ) : (
              <div className="w-20 h-20 rounded-xl grid place-items-center border border-[#197686] text-xs text-[#AAAAAA]">
                No Photo
              </div>
            )}
            <div>
              <div className="text-xl font-semibold">{attendee.name}</div>
              <div className="text-sm text-[#c9e6ea]">{attendee.email}</div>
            </div>
          </div>

          <div className="mt-4 h-px bg-[#07373F]" />

          <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
            <div>
              <div className="text-[#9dd2d9]">Event</div>
              <div className="text-[#FAFAFA]">{selection.event.title}</div>
            </div>
            <div>
              <div className="text-[#9dd2d9]">Type</div>
              <div className="text-[#FAFAFA]">{selection.type}</div>
            </div>
            <div>
              <div className="text-[#9dd2d9]">When</div>
              <div className="text-[#FAFAFA]">{selection.event.datetime}</div>
            </div>
            <div>
              <div className="text-[#9dd2d9]">Location</div>
              <div className="text-[#FAFAFA]">{selection.event.location}</div>
            </div>
            <div>
              <div className="text-[#9dd2d9]">Quantity</div>
              <div className="text-[#FAFAFA]">{selection.quantity}</div>
            </div>
            <div>
              <div className="text-[#9dd2d9]">Total</div>
              <div className="text-[#FAFAFA]">
                {selection.price === 0 ? "Free" : `$${total}`}
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-4 pt-2">
          <a
            href="/"
            className="flex-1 h-12 grid place-items-center border border-[#24A0B5] rounded-lg text-[#24A0B5]"
          >
            Book Another
          </a>
          <button
            onClick={downloadPNG}
            className="flex-1 h-12 bg-[#24A0B5] rounded-lg text-[#0A0C11] hover:bg-[#1c8ca2] transition"
          >
            Download Ticket
          </button>
        </div>
      </div>
    </div>
  );
}
