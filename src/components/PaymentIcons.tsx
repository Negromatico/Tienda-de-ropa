export const PaymentIcons = () => {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <div className="bg-white px-3 py-2 rounded border border-gray-300">
        <span className="text-xs font-semibold text-gray-700">VISA</span>
      </div>
      <div className="bg-white px-3 py-2 rounded border border-gray-300">
        <span className="text-xs font-semibold text-gray-700">Mastercard</span>
      </div>
      <div className="bg-white px-3 py-2 rounded border border-gray-300">
        <span className="text-xs font-semibold text-gray-700">PSE</span>
      </div>
      <div className="bg-white px-3 py-2 rounded border border-gray-300">
        <span className="text-xs font-semibold text-gray-700">Efectivo</span>
      </div>
    </div>
  );
};
