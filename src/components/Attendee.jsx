import React, { useState } from "react";

export default function Attendee({ onBack, onNext }) {
  const [viewOnly, setViewOnly] = useState(false);
  const [formData, setFormData] = useState({
    photo: null,
    name: "",
    email: "",
    request: "",
  });

  const handleFileChange = (e) => {
    const file = e.target.files?.[0] || null;
    setFormData((d) => ({ ...d, photo: file }));
  };

  const isValid = () =>
    /\S+@\S+\.\S+/.test(formData.email) && formData.name.trim().length > 0;

  const handleSubmit = () => {
    if (!isValid()) {
      alert("Please enter a valid name and email.");
      return;
    }
    // Save attendee info (store photo as dataURL for easy rendering later)
    if (formData.photo) {
      const reader = new FileReader();
      reader.onload = () => {
        const payload = { ...formData, photo: reader.result };
        localStorage.setItem("ticketAttendee", JSON.stringify(payload));
        setViewOnly(true);
      };
      reader.readAsDataURL(formData.photo);
    } else {
      localStorage.setItem("ticketAttendee", JSON.stringify({ ...formData, photo: null }));
      setViewOnly(true);
    }
  };

  const proceed = () => {
    if (typeof onNext === "function") onNext();
    else window.location.href = "/ticket"; // fallback route
  };

  return (
    <div className="max-w-[700px] w-full mt-10 bg-[#041E23] border border-[#0E464F] rounded-[40px] p-12 text-white mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-[28px] sm:text-[32px] font-jeju">Attendee Details</h2>
        <span className="text-sm sm:text-base font-roboto text-[#FAFAFA]">Step 2/3</span>
      </div>
      <div className="w-full h-1 rounded bg-[#0E464F] mb-6">
        <div className="h-1 w-2/3 bg-[#24A0B5] rounded" />
      </div>

      {/* Card */}
      <div className="w-full rounded-[32px] border border-[#0E464F] bg-[#08252B] p-6 space-y-5">
{/* Upload Section with Label */}
        <div className="flex flex-col gap-1">
          <label className="font-roboto text-[16px]">Upload Profile Photo</label>
          <div className="w-[508px] h-[200px] bg-[#00000033] rounded flex justify-center items-center p-[10px]">
            <div className="w-[240px] h-[240px] bg-[#0E464F] rounded-[32px] border-[4px] border-[#24A0B580] flex items-center justify-center p-[24px]">
              {formData.photo ? (
                <img
                  alt="Profile"
                  src={URL.createObjectURL(formData.photo)}
                  className="w-full h-full object-cover rounded-[28px]"
                />
              ) : (
                <label
                  htmlFor="upload-photo"
                  className="text-center font-roboto text-[16px] cursor-pointer text-white"
                >
                  Drag & drop or click to upload
                </label>
              )}
              <input
                id="upload-photo"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) =>
                  setFormData({ ...formData, photo: e.target.files[0] })
                }
              />
            </div>
          </div>
        
        </div>

        {/* Name */}
        <div className="space-y-1">
          <label className="text-[#FAFAFA]">Name</label>
          <input
            type="text"
            disabled={viewOnly}
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full bg-transparent border border-[#07373F] rounded-lg px-4 py-2 text-[#FAFAFA] focus:outline-none"
          />
        </div>

        {/* Email */}
        <div className="space-y-1">
          <label className="text-[#FAFAFA]">
            Email <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            disabled={viewOnly}
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full bg-transparent border border-[#07373F] rounded-lg px-4 py-2 text-[#FAFAFA] focus:outline-none"
          />
        </div>

        {/* Special Request */}
        <div className="space-y-1">
          <label className="text-[#FAFAFA]">Special Request</label>
          <textarea
            disabled={viewOnly}
            value={formData.request}
            onChange={(e) => setFormData({ ...formData, request: e.target.value })}
            className="w-full bg-transparent border border-[#07373F] rounded-lg px-4 py-2 text-[#FAFAFA] h-28 resize-none focus:outline-none"
          />
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-4 pt-2">
          <button
            onClick={() => (viewOnly ? setViewOnly(false) : onBack?.())}
            className="px-6 h-11 border border-[#24A0B5] text-[#24A0B5] rounded-lg transition"
          >
            Back
          </button>

          {!viewOnly ? (
            <button
              onClick={handleSubmit}
              className="px-6 h-11 bg-[#24A0B5] text-[#0A0C11] rounded-lg transition"
            >
              Get My Free Ticket
            </button>
          ) : (
            <button
              onClick={proceed}
              className="px-6 h-11 bg-[#24A0B5] text-[#0A0C11] rounded-lg transition"
            >
              Continue
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
