
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, ArrowLeft, CheckCircle2, MessageCircle } from 'lucide-react';
import { ISSUE_OPTIONS, TIME_SLOTS, WHATSAPP_URL } from '../constants';
import { IssueType } from '../types';

interface RaiseRequestProps {
  onSubmit: (ticket: any) => void;
}

const RaiseRequest: React.FC<RaiseRequestProps> = ({ onSubmit }) => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [issueType, setIssueType] = useState<IssueType | null>(null);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  const getNextThreeDates = () => {
    const dates = [];
    for (let i = 1; i <= 3; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      dates.push(d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long' }));
    }
    return dates;
  };

  const dates = getNextThreeDates();

  const handleFinish = () => {
    if (issueType && selectedDate && selectedSlot) {
      onSubmit({
        issueType,
        date: selectedDate,
        timeSlot: selectedSlot
      });
      setStep(4);
    }
  };

  return (
    <div className="p-6">
      {step < 4 && (
        <button onClick={() => step > 1 ? setStep(step - 1) : navigate(-1)} className="mb-6 p-2 bg-white rounded-full shadow-sm border border-gray-100">
          <ArrowLeft size={20} />
        </button>
      )}

      {step === 1 && (
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-800">What is the issue?</h2>
          <div className="space-y-3">
            {ISSUE_OPTIONS.map(opt => (
              <button
                key={opt}
                onClick={() => { setIssueType(opt as IssueType); setStep(2); }}
                className="w-full p-5 bg-white border border-gray-100 rounded-3xl flex justify-between items-center text-left hover:border-blue-300 active:scale-[0.98] transition-all"
              >
                <span className="font-bold text-gray-700">{opt}</span>
                <ChevronRight className="text-gray-300" />
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-800">Select Date & Time</h2>
          
          <div className="space-y-4">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Available Dates</p>
            <div className="flex gap-2">
              {dates.map(d => (
                <button
                  key={d}
                  onClick={() => setSelectedDate(d)}
                  className={`flex-1 p-3 rounded-2xl border text-center text-xs font-bold transition-all ${selectedDate === d ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white border-gray-100 text-gray-500'}`}
                >
                  {d}
                </button>
              ))}
            </div>

            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest pt-4">Time Slots</p>
            <div className="grid grid-cols-2 gap-3">
              {TIME_SLOTS.map(slot => (
                <button
                  key={slot}
                  onClick={() => setSelectedSlot(slot)}
                  className={`p-4 rounded-2xl border text-center text-xs font-bold transition-all ${selectedSlot === slot ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white border-gray-100 text-gray-500'}`}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>

          <button
            disabled={!selectedDate || !selectedSlot}
            onClick={() => setStep(3)}
            className="w-full py-4 bg-blue-600 text-white rounded-3xl font-bold disabled:bg-gray-200 transition-colors"
          >
            Next
          </button>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-800">Confirm Request</h2>
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4">
            <div className="flex justify-between">
              <span className="text-gray-400 font-medium">Issue</span>
              <span className="text-gray-800 font-bold">{issueType}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400 font-medium">Date</span>
              <span className="text-gray-800 font-bold">{selectedDate}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400 font-medium">Time Slot</span>
              <span className="text-gray-800 font-bold">{selectedSlot}</span>
            </div>
          </div>

          <div className="space-y-3">
            <button
              onClick={handleFinish}
              className="w-full py-4 bg-blue-600 text-white rounded-3xl font-bold"
            >
              Confirm & Submit
            </button>
            <a 
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 bg-green-50 text-green-600 rounded-3xl font-bold flex justify-center items-center gap-2"
            >
              <MessageCircle size={20} />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="flex flex-col items-center justify-center space-y-6 pt-12 text-center">
          <div className="w-24 h-24 bg-green-100 text-green-500 rounded-full flex items-center justify-center">
            <CheckCircle2 size={48} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Request Submitted!</h2>
            <p className="text-gray-500 max-w-xs mx-auto mt-2">Our technician will visit you on {selectedDate} during {selectedSlot}.</p>
          </div>
          <button
            onClick={() => navigate('/help')}
            className="w-full py-4 bg-blue-600 text-white rounded-3xl font-bold"
          >
            Back to HelpDesk
          </button>
        </div>
      )}
    </div>
  );
};

export default RaiseRequest;
