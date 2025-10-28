import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { CheckCircle2, Calendar, Clock, Users, User, Hash, MapPin, Download, Share2, Edit, X } from "lucide-react";
import { format } from "date-fns";

interface ConfirmationScreenProps {
  reservationData: {
    date: Date;
    time: string;
    partySize: number;
    firstName: string;
    lastName: string;
  };
  onModify: () => void;
  onNewReservation: () => void;
}

export function ConfirmationScreen({ reservationData, onModify, onNewReservation }: ConfirmationScreenProps) {
  const { date, time, partySize, firstName, lastName } = reservationData;
  const confirmationNumber = `LLR-${format(date, 'yyyy-MMdd')}-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`;
  const tableNumber = Math.floor(Math.random() * 20) + 1;

  const handleAddToCalendar = () => {
    // Mock calendar integration
    alert("Adding to calendar...");
  };

  const handlePrint = () => {
    window.print();
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Little Lemon Reservation',
        text: `Table reservation for ${partySize} on ${format(date, 'MMMM d, yyyy')} at ${time}`,
      });
    } else {
      alert("Sharing not supported on this device");
    }
  };

  return (
    <div className="min-h-screen bg-[#EDEFEE] py-12 px-4" style={{ fontFamily: 'Karla, sans-serif' }}>
      <div className="max-w-3xl mx-auto">
        {/* Success Header */}
        <div className="text-center mb-8 space-y-4">
          <div className="flex justify-center">
            <CheckCircle2 className="w-20 h-20 text-green-600 animate-bounce" />
          </div>
          <h1 className="text-[#333333] text-5xl" style={{ fontFamily: 'Markazi Text, serif' }}>
            Reservation Confirmed!
          </h1>
          <p className="text-gray-600 text-lg">
            Your table has been successfully reserved at Little Lemon
          </p>
        </div>

        {/* Confirmation Card */}
        <Card className="border-2 border-[#495E57] shadow-2xl mb-6">
          <CardContent className="p-8 space-y-6">
            <div className="text-center pb-6 border-b-2 border-gray-200">
              <h2 className="text-3xl mb-2" style={{ fontFamily: 'Markazi Text, serif', color: '#495E57' }}>
                Reservation Details
              </h2>
            </div>

            {/* Details Grid */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex items-start gap-3 p-4 bg-[#EDEFEE] rounded-lg">
                <Calendar className="w-6 h-6 text-[#495E57] mt-1" />
                <div>
                  <p className="text-sm text-gray-600 mb-1">Date</p>
                  <p className="text-lg">{format(date, 'EEEE, MMMM d, yyyy')}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-[#EDEFEE] rounded-lg">
                <Clock className="w-6 h-6 text-[#495E57] mt-1" />
                <div>
                  <p className="text-sm text-gray-600 mb-1">Time</p>
                  <p className="text-lg">{time}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-[#EDEFEE] rounded-lg">
                <Users className="w-6 h-6 text-[#495E57] mt-1" />
                <div>
                  <p className="text-sm text-gray-600 mb-1">Party Size</p>
                  <p className="text-lg">{partySize} {partySize === 1 ? 'Person' : 'People'}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-[#EDEFEE] rounded-lg">
                <User className="w-6 h-6 text-[#495E57] mt-1" />
                <div>
                  <p className="text-sm text-gray-600 mb-1">Name</p>
                  <p className="text-lg">{firstName} {lastName}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-[#F4CE14] rounded-lg">
                <MapPin className="w-6 h-6 text-[#495E57] mt-1" />
                <div>
                  <p className="text-sm text-gray-600 mb-1">Table</p>
                  <p className="text-lg">#{tableNumber}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-[#F4CE14] rounded-lg">
                <Hash className="w-6 h-6 text-[#495E57] mt-1" />
                <div>
                  <p className="text-sm text-gray-600 mb-1">Confirmation</p>
                  <p className="text-lg">{confirmationNumber}</p>
                </div>
              </div>
            </div>

            {/* QR Code Placeholder */}
            <div className="flex justify-center py-6 border-y-2 border-gray-200">
              <div className="text-center">
                <div className="w-40 h-40 bg-white border-4 border-[#495E57] rounded-lg flex items-center justify-center mb-2">
                  <div className="grid grid-cols-8 gap-1 p-2">
                    {Array.from({ length: 64 }).map((_, i) => (
                      <div
                        key={i}
                        className={`w-2 h-2 ${Math.random() > 0.5 ? 'bg-[#495E57]' : 'bg-white'}`}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-sm text-gray-600">Scan for easy check-in</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid md:grid-cols-3 gap-3 pt-4">
              <Button
                onClick={handleAddToCalendar}
                className="h-12 bg-[#495E57] hover:bg-[#3a4a44] text-white shadow-md hover:shadow-lg transition-all"
              >
                <Calendar className="w-4 h-4 mr-2" />
                Add to Calendar
              </Button>

              <Button
                onClick={onModify}
                variant="outline"
                className="h-12 border-2 border-[#495E57] text-[#495E57] hover:bg-[#495E57] hover:text-white shadow-md hover:shadow-lg transition-all"
              >
                <Edit className="w-4 h-4 mr-2" />
                Modify Booking
              </Button>

              <Button
                onClick={handlePrint}
                variant="outline"
                className="h-12 border-2 border-gray-300 text-gray-700 hover:bg-gray-100 shadow-md hover:shadow-lg transition-all"
              >
                <Download className="w-4 h-4 mr-2" />
                Print
              </Button>
            </div>

            <Button
              onClick={handleShare}
              variant="ghost"
              className="w-full text-[#495E57] hover:bg-[#EDEFEE] flex items-center justify-center gap-2"
            >
              <Share2 className="w-4 h-4" />
              Share Reservation
            </Button>
          </CardContent>
        </Card>

        {/* Additional Info */}
        <Card className="border border-gray-200 bg-gradient-to-br from-[#EE9972]/10 to-[#F4CE14]/10">
          <CardContent className="p-6">
            <div className="text-center space-y-2">
              <p className="text-[#333333]">
                Need to make changes?{" "}
                <button className="text-[#495E57] hover:underline">
                  Contact Us
                </button>
              </p>
              <p className="text-sm text-gray-600">
                📍 123 Lemon Street, Chicago, IL 60601 | 📞 (555) 123-4567
              </p>
            </div>
          </CardContent>
        </Card>

        {/* New Reservation Button */}
        <div className="mt-6 text-center">
          <Button
            onClick={onNewReservation}
            variant="ghost"
            className="text-[#495E57] hover:bg-white"
          >
            Make Another Reservation
          </Button>
        </div>
      </div>
    </div>
  );
}
