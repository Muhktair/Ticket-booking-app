
// BookingConfirmation.jsx
export default function BookingConfirmation() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-lg max-w-md w-full p-8 text-center">
        {/* Success Icon */}
        <div className="mx-auto mb-6 w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
          <svg
            className="w-8 h-8 text-green-600"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>

        {/* Title */}
        <h1 className="text-2xl font-bold text-gray-800">Booking Confirmed!</h1>
        <p className="text-gray-600 mt-2">
          Your booking has been successfully confirmed. You will receive an email with the details.
        </p>

        {/* Booking Details */}
        <div className="mt-6 text-left space-y-3">
          <div className="flex items-center justify-between border-b pb-2">
            <span className="text-gray-500">Booking ID</span>
            <span className="font-medium text-gray-800">#BKG-87452</span>
          </div>
          <div className="flex items-center justify-between border-b pb-2">
            <span className="text-gray-500">Passenger Name</span>
            <span className="font-medium text-gray-800">John Doe</span>
          </div>
          <div className="flex items-center justify-between border-b pb-2">
            <span className="text-gray-500">Flight</span>
            <span className="font-medium text-gray-800">Lagos → Cotonou</span>
          </div>
          <div className="flex items-center justify-between border-b pb-2">
            <span className="text-gray-500">Date</span>
            <span className="font-medium text-gray-800">15 Aug 2025</span>
          </div>
        </div>

        {/* Back to Home Button */}
        <button
          className="mt-8 w-full bg-green-600 hover:bg-green-700 text-white font-medium py-3 rounded-xl transition"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}

