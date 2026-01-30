
import React from 'react';
import { SupportTicket, TicketStatus } from '../types';
import { ArrowLeft, Clock, CheckCircle, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface TrackTicketsProps {
  tickets: SupportTicket[];
}

const TrackTickets: React.FC<TrackTicketsProps> = ({ tickets }) => {
  const navigate = useNavigate();

  return (
    <div className="p-6">
      <button onClick={() => navigate(-1)} className="mb-6 p-2 bg-white rounded-full shadow-sm border border-gray-100">
        <ArrowLeft size={20} />
      </button>

      <h1 className="text-2xl font-bold text-gray-800 mb-6">My Tickets</h1>

      {tickets.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-gray-100">
          <Ticket size={48} className="mx-auto text-gray-200 mb-4" />
          <p className="text-gray-400 font-bold">No active tickets found</p>
        </div>
      ) : (
        <div className="space-y-4">
          {tickets.map(ticket => (
            <div key={ticket.id} className="bg-white rounded-3xl p-5 border border-gray-100 shadow-sm space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-xs font-bold text-blue-500 uppercase tracking-widest">{ticket.id}</p>
                  <h3 className="text-lg font-bold text-gray-800">{ticket.issueType}</h3>
                </div>
                <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${ticket.status === TicketStatus.Open ? 'bg-orange-50 text-orange-500' : 'bg-green-50 text-green-500'}`}>
                  {ticket.status}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2 border-t border-gray-50">
                <div className="flex items-center gap-2">
                  <Calendar size={14} className="text-gray-400" />
                  <span className="text-xs font-bold text-gray-600">{ticket.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={14} className="text-gray-400" />
                  <span className="text-xs font-bold text-gray-600">{ticket.timeSlot}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

import { Ticket } from 'lucide-react';
export default TrackTickets;
