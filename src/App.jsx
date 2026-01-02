import { useState } from 'react';
import TicketFormContainer from './components/TicketFormContainer';
import Attendee from './components/Attendee';
import BookingConfirmation from './components/BookingConfirmation'; // ✅ New Component
import Navbar from './components/Navbar';

function App() {
  const [step, setStep] = useState(1);

  return (
    <div className="min-h-screen bg-[#02191D] text-white px-4">
      {/* 🔝 Navbar */}
      <Navbar />

      {/* 🧾 Step Pages */}
      <div className="flex justify-center items-start pt-2 w-full">
        {step === 1 && (
          <TicketFormContainer onNext={() => setStep(2)} />
        )}

        {step === 2 && (
          <Attendee onBack={() => setStep(1)} onNext={() => setStep(3)} />
        )}

        {step === 3 && (
          <BookingConfirmation onBack={() => setStep(2)} />
        )}
      </div>
    </div>
  );
}

export default App;
