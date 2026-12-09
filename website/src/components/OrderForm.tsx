import { useState, useEffect } from 'react';
import { ServiceType, Order } from '../App';

interface OrderFormProps {
  serviceType: ServiceType;
  onSubmit: (order: Omit<Order, 'id' | 'status'>) => void;
  onCancel: () => void;
}

export function OrderForm({ serviceType, onSubmit, onCancel }: OrderFormProps) {
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    address: '',
    pickupLocation: '',
    details: '',
    numberOfPeople: 1,
    tourDuration: '',
    specialRequests: '',
    price: 0
  });

  const serviceName = 
    serviceType === 'desert-safari' ? 'سفاري صحراوي' : 
    serviceType === 'city-tour' ? 'جولة المدينة' : 
    serviceType === 'mountain-hiking' ? 'تسلق الجبال' :
    serviceType === 'cultural-heritage' ? 'التراث الثقافي' :
    'رياضات المغامرة';

  const serviceIcon = 
    serviceType === 'desert-safari' ? '🏜️' : 
    serviceType === 'city-tour' ? '🏙️' : 
    serviceType === 'mountain-hiking' ? '⛰️' :
    serviceType === 'cultural-heritage' ? '🕌' :
    '🏄';

  const tourDurations = 
    serviceType === 'desert-safari' ? ['6 ساعات', '8 ساعات', 'يوم كامل'] :
    serviceType === 'city-tour' ? ['4 ساعات', '5 ساعات', '6 ساعات'] :
    serviceType === 'mountain-hiking' ? ['7 ساعات', '8 ساعات', 'يومين'] :
    serviceType === 'cultural-heritage' ? ['4 ساعات', '5 ساعات', '6 ساعات'] :
    ['5 ساعات', '7 ساعات', 'يوم كامل'];

  const calculatePrice = () => {
    let basePrice = 0;
    
    // السعر الأساسي حسب نوع الجولة (للشخص الواحد)
    if (serviceType === 'desert-safari') {
      basePrice = 350;
      if (formData.tourDuration === '8 ساعات') basePrice = 400;
      if (formData.tourDuration === 'يوم كامل') basePrice = 500;
    } else if (serviceType === 'city-tour') {
      basePrice = 250;
      if (formData.tourDuration === '5 ساعات') basePrice = 280;
      if (formData.tourDuration === '6 ساعات') basePrice = 320;
    } else if (serviceType === 'mountain-hiking') {
      basePrice = 300;
      if (formData.tourDuration === '8 ساعات') basePrice = 350;
      if (formData.tourDuration === 'يومين') basePrice = 650;
    } else if (serviceType === 'cultural-heritage') {
      basePrice = 200;
      if (formData.tourDuration === '5 ساعات') basePrice = 240;
      if (formData.tourDuration === '6 ساعات') basePrice = 280;
    } else if (serviceType === 'adventure-sports') {
      basePrice = 400;
      if (formData.tourDuration === '7 ساعات') basePrice = 500;
      if (formData.tourDuration === 'يوم كامل') basePrice = 650;
    }
    
    // الضرب في عدد الأشخاص
    const totalPrice = basePrice * formData.numberOfPeople;
    
    setFormData({ ...formData, price: Math.round(totalPrice) });
  };

  // حساب السعر عند تغيير عدد الأشخاص أو مدة الجولة
  useEffect(() => {
    if (formData.numberOfPeople > 0 && formData.tourDuration) {
      calculatePrice();
    }
  }, [formData.numberOfPeople, formData.tourDuration, serviceType]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.date || !formData.time || !formData.pickupLocation || !formData.tourDuration) {
      alert('الرجاء ملء جميع الحقول المطلوبة');
      return;
    }

    if (formData.numberOfPeople < 1) {
      alert('يجب أن يكون عدد الأشخاص على الأقل 1');
      return;
    }

    onSubmit({
      serviceType,
      date: formData.date,
      time: formData.time,
      address: formData.pickupLocation,
      pickupLocation: formData.pickupLocation,
      details: formData.details || `${serviceName} - ${formData.numberOfPeople} أشخاص`,
      numberOfPeople: formData.numberOfPeople,
      tourDuration: formData.tourDuration,
      specialRequests: formData.specialRequests,
      price: formData.price
    });
  };

  return (
    <div className="p-4 pb-24" dir="rtl">
      <div className="mb-6 mt-2">
        <button
          onClick={onCancel}
          className="mb-4 text-gray-600 hover:text-gray-800 flex items-center gap-2"
        >
          <span>→</span>
          رجوع
        </button>
        
        <div className="flex items-center gap-3 mb-2">
          <span className="text-4xl">{serviceIcon}</span>
          <div>
            <h2 className="text-gray-800">{serviceName}</h2>
            <p className="text-gray-600">احجز جولتك الآن</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* عدد الأشخاص */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-2">عدد الأشخاص *</label>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setFormData({ ...formData, numberOfPeople: Math.max(1, formData.numberOfPeople - 1) })}
              className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-lg flex items-center justify-center transition-colors"
            >
              -
            </button>
            <input
              type="number"
              min="1"
              required
              value={formData.numberOfPeople}
              onChange={(e) => setFormData({ ...formData, numberOfPeople: parseInt(e.target.value) || 1 })}
              className="flex-1 text-center bg-gray-50 rounded-lg py-2 px-4 border border-gray-300 focus:border-green-500 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setFormData({ ...formData, numberOfPeople: formData.numberOfPeople + 1 })}
              className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-lg flex items-center justify-center transition-colors"
            >
              +
            </button>
          </div>
        </div>

        {/* مدة الجولة */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-2">مدة الجولة *</label>
          <select
            required
            value={formData.tourDuration}
            onChange={(e) => setFormData({ ...formData, tourDuration: e.target.value })}
            className="w-full bg-gray-50 rounded-lg py-3 px-4 border border-gray-300 focus:border-green-500 focus:outline-none"
          >
            <option value="">اختر المدة</option>
            {tourDurations.map(duration => (
              <option key={duration} value={duration}>{duration}</option>
            ))}
          </select>
        </div>

        {/* التاريخ والوقت */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <label className="block text-sm text-gray-700 mb-2">التاريخ *</label>
            <input
              type="date"
              required
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              min={new Date().toISOString().split('T')[0]}
              className="w-full bg-gray-50 rounded-lg py-3 px-4 border border-gray-300 focus:border-green-500 focus:outline-none"
            />
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <label className="block text-sm text-gray-700 mb-2">الوقت *</label>
            <input
              type="time"
              required
              value={formData.time}
              onChange={(e) => setFormData({ ...formData, time: e.target.value })}
              className="w-full bg-gray-50 rounded-lg py-3 px-4 border border-gray-300 focus:border-green-500 focus:outline-none"
            />
          </div>
        </div>

        {/* نقطة الانطلاق */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-2">نقطة الانطلاق (موقع الاستلام) *</label>
          <input
            type="text"
            required
            value={formData.pickupLocation}
            onChange={(e) => setFormData({ ...formData, pickupLocation: e.target.value })}
            placeholder="مثال: فندق الريتز كارلتون، الرياض"
            className="w-full bg-gray-50 rounded-lg py-3 px-4 border border-gray-300 focus:border-green-500 focus:outline-none"
          />
        </div>

        {/* طلبات خاصة */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-2">طلبات خاصة (اختياري)</label>
          <textarea
            value={formData.specialRequests}
            onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
            placeholder="مثال: نريد مصور محترف، نحتاج معدات تسلق، لدينا أطفال..."
            rows={3}
            className="w-full bg-gray-50 rounded-lg py-3 px-4 border border-gray-300 focus:border-green-500 focus:outline-none resize-none"
          />
        </div>

        {/* ملخص السعر */}
        {formData.price > 0 && (
          <div className="bg-gradient-to-r from-green-50 to-teal-50 rounded-xl p-4 border border-green-200">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-700">عدد الأشخاص:</span>
                <span className="text-gray-800">{formData.numberOfPeople} شخص</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-700">مدة الجولة:</span>
                <span className="text-gray-800">{formData.tourDuration}</span>
              </div>
              <div className="border-t border-green-300 pt-2 mt-2">
                <div className="flex justify-between">
                  <span className="text-gray-800">الإجمالي:</span>
                  <span className="text-green-700 text-lg">{formData.price} ريال</span>
                </div>
              </div>
              <p className="text-xs text-gray-600 mt-2">
                * السعر يشمل: النقل، المرشد السياحي، الوجبات (حسب نوع الجولة)، والمعدات اللازمة
              </p>
            </div>
          </div>
        )}

        {/* أزرار الإجراءات */}
        <div className="flex gap-3 pt-2">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl py-4 transition-colors"
          >
            إلغاء
          </button>
          <button
            type="submit"
            disabled={!formData.tourDuration || formData.price === 0}
            className={`flex-1 rounded-xl py-4 transition-all ${
              formData.tourDuration && formData.price > 0
                ? 'bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 text-white shadow-md hover:shadow-lg'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            تأكيد الحجز
          </button>
        </div>

        {/* ملاحظة الدفع */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <span className="text-xl">💰</span>
            <div>
              <p className="text-sm text-gray-700">
                <strong>طريقة الدفع:</strong> نقداً عند بدء الجولة
              </p>
              <p className="text-xs text-gray-600 mt-1">
                قريباً سنضيف طرق دفع إلكترونية آمنة
              </p>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
