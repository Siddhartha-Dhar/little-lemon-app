import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Checkbox } from "./ui/checkbox";
import { Progress } from "./ui/progress";
import { ArrowLeft } from "lucide-react";

interface CustomerDetailsScreenProps {
  onConfirm: (data: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    specialOffers: boolean;
    reminders: boolean;
  }) => void;
  onBack: () => void;
}

export function CustomerDetailsScreen({ onConfirm, onBack }: CustomerDetailsScreenProps) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [specialOffers, setSpecialOffers] = useState(false);
  const [reminders, setReminders] = useState(true);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    
    if (!firstName.trim()) newErrors.firstName = "First name is required";
    if (!lastName.trim()) newErrors.lastName = "Last name is required";
    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Please enter a valid email";
    }
    if (!phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\d{10,}$/.test(phone.replace(/\D/g, ''))) {
      newErrors.phone = "Please enter a valid phone number";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleConfirm = () => {
    if (validate()) {
      onConfirm({ firstName, lastName, email, phone, specialOffers, reminders });
    }
  };

  return (
    <div className="min-h-screen bg-[#EDEFEE] py-8 px-4" style={{ fontFamily: 'Karla, sans-serif' }}>
      <div className="max-w-2xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-[#333333]">Step 2 of 3</span>
            <span className="text-sm text-[#495E57]">67% Complete</span>
          </div>
          <Progress value={67} className="h-2" />
        </div>

        {/* Form Container */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 space-y-6">
          <h2 className="text-[#333333] text-4xl mb-2" style={{ fontFamily: 'Markazi Text, serif' }}>
            Your Details
          </h2>
          <p className="text-gray-600 mb-6">Please provide your contact information to confirm the reservation.</p>

          {/* First Name */}
          <div className="space-y-2">
            <label className="block text-[#333333]">
              First Name <span className="text-[#EE9972]">*</span>
            </label>
            <Input
              value={firstName}
              onChange={(e) => {
                setFirstName(e.target.value);
                if (errors.firstName) setErrors({ ...errors, firstName: '' });
              }}
              placeholder="Enter your first name"
              className={`h-12 border-2 transition-all ${
                errors.firstName 
                  ? 'border-[#EE9972] focus:border-[#EE9972]' 
                  : 'border-gray-200 focus:border-[#495E57]'
              }`}
            />
            {errors.firstName && (
              <p className="text-sm text-[#EE9972]">{errors.firstName}</p>
            )}
          </div>

          {/* Last Name */}
          <div className="space-y-2">
            <label className="block text-[#333333]">
              Last Name <span className="text-[#EE9972]">*</span>
            </label>
            <Input
              value={lastName}
              onChange={(e) => {
                setLastName(e.target.value);
                if (errors.lastName) setErrors({ ...errors, lastName: '' });
              }}
              placeholder="Enter your last name"
              className={`h-12 border-2 transition-all ${
                errors.lastName 
                  ? 'border-[#EE9972] focus:border-[#EE9972]' 
                  : 'border-gray-200 focus:border-[#495E57]'
              }`}
            />
            {errors.lastName && (
              <p className="text-sm text-[#EE9972]">{errors.lastName}</p>
            )}
          </div>

          {/* Email */}
          <div className="space-y-2">
            <label className="block text-[#333333]">
              Email <span className="text-[#EE9972]">*</span>
            </label>
            <Input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors({ ...errors, email: '' });
              }}
              placeholder="your.email@example.com"
              className={`h-12 border-2 transition-all ${
                errors.email 
                  ? 'border-[#EE9972] focus:border-[#EE9972]' 
                  : 'border-gray-200 focus:border-[#495E57]'
              }`}
            />
            {errors.email && (
              <p className="text-sm text-[#EE9972]">{errors.email}</p>
            )}
          </div>

          {/* Phone */}
          <div className="space-y-2">
            <label className="block text-[#333333]">
              Phone <span className="text-[#EE9972]">*</span>
            </label>
            <Input
              type="tel"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if (errors.phone) setErrors({ ...errors, phone: '' });
              }}
              placeholder="(555) 123-4567"
              className={`h-12 border-2 transition-all ${
                errors.phone 
                  ? 'border-[#EE9972] focus:border-[#EE9972]' 
                  : 'border-gray-200 focus:border-[#495E57]'
              }`}
            />
            {errors.phone && (
              <p className="text-sm text-[#EE9972]">{errors.phone}</p>
            )}
          </div>

          {/* Checkboxes */}
          <div className="space-y-4 pt-4 border-t">
            <div className="flex items-start gap-3">
              <Checkbox
                id="offers"
                checked={specialOffers}
                onCheckedChange={(checked) => setSpecialOffers(checked as boolean)}
                className="mt-1 border-[#495E57] data-[state=checked]:bg-[#495E57]"
              />
              <label
                htmlFor="offers"
                className="text-sm text-[#333333] cursor-pointer leading-relaxed"
              >
                Sign up for special offers and promotions from Little Lemon
              </label>
            </div>

            <div className="flex items-start gap-3">
              <Checkbox
                id="reminders"
                checked={reminders}
                onCheckedChange={(checked) => setReminders(checked as boolean)}
                className="mt-1 border-[#495E57] data-[state=checked]:bg-[#495E57]"
              />
              <label
                htmlFor="reminders"
                className="text-sm text-[#333333] cursor-pointer leading-relaxed"
              >
                Send reservation reminders via email and SMS
              </label>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-4 pt-6">
            <Button
              onClick={handleConfirm}
              className="w-full h-14 bg-[#495E57] hover:bg-[#3a4a44] text-white text-lg shadow-lg hover:shadow-xl transition-all duration-200"
              style={{ fontFamily: 'Karla, sans-serif' }}
            >
              Confirm Reservation
            </Button>

            <Button
              onClick={onBack}
              variant="ghost"
              className="w-full text-[#495E57] hover:bg-[#EDEFEE] flex items-center justify-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
