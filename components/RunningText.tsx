import React from 'react';
import {
  Leaf,
  ShieldCheck,
  Truck,
  Milk,
  Recycle,
  Sun,
  Droplet,
  MapPin
} from 'lucide-react';

const TEXT_ITEMS = [
  { label: "100% Natural Milk", icon: Leaf },
  { label: "Farm Fresh Daily", icon: Sun },
  { label: "No Preservatives", icon: ShieldCheck },
  { label: "Hygienic Milking", icon: Droplet },
  { label: "Freshly Bottled", icon: Milk },
  { label: "Morning Delivery", icon: Truck },
  { label: "Return Glass Bottle", icon: Recycle },
  { label: "Made in India", icon: MapPin }
];

export const RunningText: React.FC = () => {
  return (
    <div className="bg-[#FDFBF7] py-4 border-y border-gray-100 overflow-hidden relative">
      <div className="flex w-[200%] animate-marquee">

        {[0, 1].map((loop) => (
          <div key={loop} className="flex whitespace-nowrap">
            {TEXT_ITEMS.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={`${loop}-${index}`}
                  className="flex items-center mx-6 md:mx-10"
                >
                  <Icon
                    size={18}
                    className="text-brandGreen mr-2"
                    strokeWidth={1.8}
                  />
                  <span className="text-lg md:text-xl font-medium text-slate-700 italic tracking-wide">
                    {item.label}
                  </span>
                  <span className="ml-12 md:ml-20 text-brandGreen/60">•</span>
                </div>
              );
            })}
          </div>
        ))}

      </div>
    </div>
  );
};
