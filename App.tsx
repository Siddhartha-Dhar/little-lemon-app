import { useState } from "react";
import { ReservationHeader } from "./components/ReservationHeader";
import { TableSelectionScreen } from "./components/TableSelectionScreen";
import { CustomerDetailsScreen } from "./components/CustomerDetailsScreen";
import { ConfirmationScreen } from "./components/ConfirmationScreen";

type Screen = "table-selection" | "customer-details" | "confirmation";

interface ReservationData {
  date: Date;
  time: string;
  partySize: number;
  specialRequests: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  specialOffers: boolean;
  reminders: boolean;
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("table-selection");
  const [reservationData, setReservationData] = useState<Partial<ReservationData>>({});

  const handleTableSelection = (data: {
    date: Date;
    time: string;
    partySize: number;
    specialRequests: string;
  }) => {
    setReservationData({ ...reservationData, ...data });
    setCurrentScreen("customer-details");
  };

  const handleCustomerDetails = (data: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    specialOffers: boolean;
    reminders: boolean;
  }) => {
    setReservationData({ ...reservationData, ...data });
    setCurrentScreen("confirmation");
  };

  const handleBackToTableSelection = () => {
    setCurrentScreen("table-selection");
  };

  const handleModifyReservation = () => {
    setCurrentScreen("table-selection");
  };

  const handleNewReservation = () => {
    setReservationData({});
    setCurrentScreen("table-selection");
  };

  return (
    <div className="min-h-screen bg-[#EDEFEE]">
      <ReservationHeader />
      
      {currentScreen === "table-selection" && (
        <TableSelectionScreen onContinue={handleTableSelection} />
      )}

      {currentScreen === "customer-details" && (
        <CustomerDetailsScreen
          onConfirm={handleCustomerDetails}
          onBack={handleBackToTableSelection}
        />
      )}

      {currentScreen === "confirmation" && reservationData.date && (
        <ConfirmationScreen
          reservationData={{
            date: reservationData.date,
            time: reservationData.time!,
            partySize: reservationData.partySize!,
            firstName: reservationData.firstName!,
            lastName: reservationData.lastName!,
          }}
          onModify={handleModifyReservation}
          onNewReservation={handleNewReservation}
        />
      )}
    </div>
  );
}
