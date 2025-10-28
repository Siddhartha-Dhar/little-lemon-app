import { useState } from "react";
import { Calendar } from "./ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { CalendarIcon, Clock, Users, ChevronDown, Minus, Plus, Phone } from "lucide-react";
import { format } from "date-fns";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface TableSelectionScreenProps {
  onContinue: (data: {
    date: Date;
    time: string;
    partySize: number;
    specialRequests: string;
  }) => void;
}

const timeSlots = [
  "5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM",
  "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM",
  "9:00 PM", "9:30 PM"
];

export function TableSelectionScreen({ onContinue }: TableSelectionScreenProps) {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  
  const [date, setDate] = useState<Date>(tomorrow);
  const [time, setTime] = useState<string>("7:00 PM");
  const [partySize, setPartySize] = useState<number>(4);
  const [specialRequests, setSpecialRequests] = useState<string>("");
  const [showCalendar, setShowCalendar] = useState(false);
  const [showTimeSlots, setShowTimeSlots] = useState(false);

  const handleContinue = () => {
    onContinue({ date, time, partySize, specialRequests });
  };

  return (
    <div className="min-h-screen bg-[#EDEFEE]" style={{ fontFamily: 'Karla, sans-serif' }}>
      {/* Hero Section */}
      <div className="relative h-64 bg-gradient-to-br from-[#495E57] to-[#3a4a44] overflow-hidden">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1751011983324-fe9d30fe9efd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwZm9vZCUyMHRhYmxlfGVufDF8fHx8MTc2MTU5MzYwOHww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Restaurant ambiance"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="relative z-10 flex items-center justify-center h-full">
          <h1 className="text-white text-5xl" style={{ fontFamily: 'Markazi Text, serif' }}>
            Reserve Your Table
          </h1>
        </div>
      </div>

      {/* Form Container */}
      <div className="max-w-2xl mx-auto px-4 -mt-16 relative z-20 pb-12">
        <div className="bg-white rounded-2xl shadow-2xl p-8 space-y-6">
          <h2 className="text-[#333333] text-3xl mb-6" style={{ fontFamily: 'Markazi Text, serif' }}>
            Book a Table
          </h2>

          {/* Date Picker */}
          <div className="space-y-2">
            <label className="block text-[#333333]">Date</label>
            <Popover open={showCalendar} onOpenChange={setShowCalendar}>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="w-full justify-between h-12 bg-white border-2 border-gray-200 hover:border-[#495E57] transition-all"
                >
                  <span className="flex items-center gap-2">
                    <CalendarIcon className="w-5 h-5 text-[#495E57]" />
                    {format(date, "MMMM d, yyyy")}
                  </span>
                  <ChevronDown className="w-4 h-4 text-gray-500" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={(newDate) => {
                    if (newDate) setDate(newDate);
                    setShowCalendar(false);
                  }}
                  disabled={(date) => date < new Date()}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Time Slots */}
          <div className="space-y-2">
            <label className="block text-[#333333]">Time</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {timeSlots.map((slot) => (
                <button
                  key={slot}
                  onClick={() => setTime(slot)}
                  className={`
                    h-12 rounded-lg border-2 transition-all duration-200 flex items-center justify-center gap-2
                    ${time === slot 
                      ? 'bg-[#495E57] text-white border-[#495E57] shadow-lg scale-105' 
                      : 'bg-white text-[#333333] border-gray-200 hover:border-[#495E57] hover:shadow-md'
                    }
                  `}
                >
                  <Clock className="w-4 h-4" />
                  {slot}
                </button>
              ))}
            </div>
          </div>

          {/* Party Size */}
          <div className="space-y-2">
            <label className="block text-[#333333]">Party Size</label>
            <div className="flex items-center gap-4 bg-white border-2 border-gray-200 rounded-lg p-4 hover:border-[#495E57] transition-all">
              <button
                onClick={() => setPartySize(Math.max(1, partySize - 1))}
                className="w-10 h-10 rounded-full bg-[#EDEFEE] hover:bg-[#495E57] hover:text-white transition-all flex items-center justify-center"
              >
                <Minus className="w-5 h-5" />
              </button>
              <div className="flex-1 text-center flex items-center justify-center gap-2">
                <Users className="w-5 h-5 text-[#495E57]" />
                <span className="text-xl">{partySize} {partySize === 1 ? 'Person' : 'People'}</span>
              </div>
              <button
                onClick={() => setPartySize(Math.min(20, partySize + 1))}
                className="w-10 h-10 rounded-full bg-[#EDEFEE] hover:bg-[#495E57] hover:text-white transition-all flex items-center justify-center"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Special Requests */}
          <div className="space-y-2">
            <label className="block text-[#333333]">Special Requests (Optional)</label>
            <Textarea
              value={specialRequests}
              onChange={(e) => setSpecialRequests(e.target.value)}
              placeholder="Any dietary restrictions, seating preferences, or special occasions..."
              className="min-h-24 border-2 border-gray-200 focus:border-[#495E57] transition-all resize-none"
            />
          </div>

          {/* Continue Button */}
          <Button
            onClick={handleContinue}
            className="w-full h-14 bg-[#F4CE14] hover:bg-[#e5c012] text-[#333333] text-lg shadow-lg hover:shadow-xl transition-all duration-200"
            style={{ fontFamily: 'Karla, sans-serif' }}
          >
            Find Available Tables
          </Button>

          {/* Secondary Actions */}
          <div className="flex gap-4 pt-4">
            <Button
              variant="ghost"
              className="flex-1 text-[#495E57] hover:bg-[#EDEFEE]"
            >
              Back to Menu
            </Button>
            <Button
              variant="ghost"
              className="flex-1 text-[#495E57] hover:bg-[#EDEFEE] flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4" />
              Call Restaurant
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
