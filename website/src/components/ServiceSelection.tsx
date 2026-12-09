import { ServiceType } from '../App';

interface ServiceSelectionProps {
  onSelectService: (service: ServiceType) => void;
}

export function ServiceSelection({ onSelectService }: ServiceSelectionProps) {
  const services = [
    {
      id: 'desert-safari' as ServiceType,
      name: 'سفاري صحراوي',
      description: 'مغامرة صحراوية لا تُنسى مع عشاء تقليدي',
      icon: '🏜️',
      price: 'من 350 ريال للشخص',
      color: 'from-orange-600 to-amber-700',
      features: ['قيادة على الكثبان', 'عشاء بدوي', 'عروض تراثية', 'تصوير احترافي']
    },
    {
      id: 'city-tour' as ServiceType,
      name: 'جولة المدينة',
      icon: '🏙️',
      description: 'اكتشف معالم المملكة التاريخية والحديثة',
      price: 'من 250 ريال للشخص',
      color: 'from-blue-600 to-cyan-600',
      features: ['مرشد سياحي', 'نقل فاخر', 'دخول المتاحف', 'جولة 4-6 ساعات']
    },
    {
      id: 'mountain-hiking' as ServiceType,
      name: 'تسلق الجبال',
      icon: '⛰️',
      description: 'رحلات تسلق للجبال والمرتفعات الخلابة',
      price: 'من 300 ريال للشخص',
      color: 'from-green-700 to-teal-700',
      features: ['مرشد محترف', 'معدات التسلق', 'وجبات خفيفة', 'تأمين شامل']
    },
    {
      id: 'cultural-heritage' as ServiceType,
      name: 'التراث الثقافي',
      icon: '🕌',
      description: 'جولات في المواقع التراثية والتاريخية',
      price: 'من 200 ريال للشخص',
      color: 'from-purple-600 to-pink-600',
      features: ['مواقع تراثية', 'شرح تاريخي', 'جولة تصويرية', 'هدايا تذكارية']
    },
    {
      id: 'adventure-sports' as ServiceType,
      name: 'رياضات المغامرة',
      icon: '🏄',
      description: 'رياضات مائية وأنشطة مثيرة',
      price: 'من 400 ريال للشخص',
      color: 'from-teal-600 to-cyan-700',
      features: ['رياضات مائية', 'معدات احترافية', 'مدرب خاص', 'تأمين كامل']
    }
  ];

  return (
    <div className="p-4 pb-24" dir="rtl">
      <div className="mb-6 mt-2">
        <h2 className="text-gray-800 mb-1">اختر نوع الجولة</h2>
        <p className="text-gray-600">اختر الجولة المناسبة لمغامرتك القادمة</p>
      </div>

      <div className="space-y-4">
        {services.map(service => (
          <div
            key={service.id}
            onClick={() => onSelectService(service.id)}
            className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all cursor-pointer active:scale-98 border border-gray-100"
          >
            <div className={`bg-gradient-to-r ${service.color} p-6 text-white`}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="text-4xl">{service.icon}</span>
                  <div>
                    <h3 className="text-white mb-1">{service.name}</h3>
                    <p className="text-sm text-white/90">{service.description}</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-white/90">{service.price}</p>
                <button className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg text-sm transition-colors text-white">
                  احجز الآن ←
                </button>
              </div>
            </div>
            
            <div className="p-4">
              <p className="text-sm text-gray-600 mb-3">المميزات:</p>
              <div className="grid grid-cols-2 gap-2">
                {service.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm text-gray-700">
                    <span className="text-green-500">✓</span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 bg-green-50 rounded-xl p-4 border border-green-100">
        <div className="flex items-start gap-3">
          <span className="text-2xl">🌟</span>
          <div>
            <p className="text-sm text-gray-700 mb-1">تجربة سياحية استثنائية</p>
            <p className="text-xs text-gray-600">
              مرشدون محترفون وبرامج مصممة خصيصاً لراحتك ومتعتك
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
