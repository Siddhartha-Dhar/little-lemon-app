import { Phone } from "lucide-react";

export function ReservationHeader() {
  return (
    <header className="bg-[#495E57] text-white py-4 px-6 shadow-md">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-[#F4CE14] rounded-full flex items-center justify-center">
            <span className="text-2xl" style={{ fontFamily: 'Markazi Text, serif' }}>🍋</span>
          </div>
          <h1 className="text-2xl" style={{ fontFamily: 'Markazi Text, serif' }}>Little Lemon</h1>
        </div>
        <button className="flex items-center gap-2 text-sm hover:text-[#F4CE14] transition-colors">
          <Phone className="w-4 h-4" />
          <span style={{ fontFamily: 'Karla, sans-serif' }}>Call Restaurant</span>
        </button>
      </div>
    </header>
  );
}
