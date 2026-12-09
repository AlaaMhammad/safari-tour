import { Order } from '../App';

interface HomeScreenProps {
  onSelectService: () => void;
  onViewHistory: () => void;
  onViewProfile: () => void;
  orders: Order[];
}

export function HomeScreen({ onSelectService, onViewHistory, orders }: HomeScreenProps) {
  const pendingOrders = orders.filter(o => o.status === 'pending' || o.status === 'in-progress');
  const completedOrders = orders.filter(o => o.status === 'completed');

  const getServiceName = (serviceType: string) => {
    switch(serviceType) {
      case 'desert-safari': return 'سفاري صحراوي';
      case 'city-tour': return 'جولة المدينة';
      case 'mountain-hiking': return 'تسلق الجبال';
      case 'cultural-heritage': return 'التراث الثقافي';
      case 'adventure-sports': return 'رياضات المغامرة';
      default: return 'جولة';
    }
  };

  const getServiceIcon = (serviceType: string) => {
    switch(serviceType) {
      case 'desert-safari': return '🏜️';
      case 'city-tour': return '🏙️';
      case 'mountain-hiking': return '⛰️';
      case 'cultural-heritage': return '🕌';
      case 'adventure-sports': return '🏄';
      default: return '🗺️';
    }
  };

  return (
    <div className="pb-24" dir="rtl">
      {/* Hero Section with Gradient */}
      <div className="relative bg-gradient-to-br from-green-600 via-teal-600 to-green-700 pt-8 pb-32 px-4 overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24"></div>
        
        <div className="relative z-10">
          {/* Welcome Text */}
          <div className="mb-6">
            <h1 className="text-white mb-2">مرحباً بك في Safari Tour</h1>
            <p className="text-white/90 text-sm">استكشف جمال المملكة العربية السعودية 🇸🇦</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3 text-center border border-white/30">
              <div className="text-2xl text-white mb-1">{orders.length}</div>
              <div className="text-xs text-white/90">إجمالي الحجوزات</div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3 text-center border border-white/30">
              <div className="text-2xl text-white mb-1">{pendingOrders.length}</div>
              <div className="text-xs text-white/90">قيد التنفيذ</div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3 text-center border border-white/30">
              <div className="text-2xl text-white mb-1">{completedOrders.length}</div>
              <div className="text-xs text-white/90">مكتملة</div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions - Floating Cards */}
      <div className="px-4 -mt-20 relative z-20 mb-6">
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={onSelectService}
            className="bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all active:scale-95 border border-gray-100"
          >
            <div className="bg-gradient-to-br from-green-100 to-teal-100 rounded-full w-14 h-14 flex items-center justify-center mb-3 mx-auto">
              <span className="text-3xl">🏜️</span>
            </div>
            <p className="text-gray-800 text-center">احجز جولة جديدة</p>
          </button>
          
          <button
            onClick={onViewHistory}
            className="bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all active:scale-95 border border-gray-100"
          >
            <div className="bg-gradient-to-br from-blue-100 to-cyan-100 rounded-full w-14 h-14 flex items-center justify-center mb-3 mx-auto">
              <span className="text-3xl">📋</span>
            </div>
            <p className="text-gray-800 text-center">حجوزاتي</p>
          </button>
        </div>
      </div>

      {/* Active Orders Section */}
      {pendingOrders.length > 0 && (
        <div className="px-4 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-800">الحجوزات النشطة</h3>
            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs">
              {pendingOrders.length} جولة
            </span>
          </div>
          <div className="space-y-3">
            {pendingOrders.slice(0, 3).map(order => (
              <div key={order.id} className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-4 shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-3">
                  <div className="bg-gradient-to-br from-green-100 to-teal-100 rounded-xl w-12 h-12 flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">{getServiceIcon(order.serviceType)}</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="text-gray-800 mb-1">{getServiceName(order.serviceType)}</p>
                        <p className="text-xs text-gray-600">{order.details}</p>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs whitespace-nowrap ${
                        order.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {order.status === 'pending' ? 'قيد المراجعة' : 'قيد التنفيذ'}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-gray-600 mb-2">
                      <div className="flex items-center gap-1">
                        <span>📅</span>
                        <span>{order.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span>👥</span>
                        <span>{order.numberOfPeople} أشخاص</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-gray-200">
                      <span className="text-xs text-gray-600">📍 {order.pickupLocation || order.address}</span>
                      <span className="text-green-700">{order.price} ر.س</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {pendingOrders.length > 3 && (
            <button
              onClick={onViewHistory}
              className="w-full mt-3 bg-white border border-gray-200 hover:border-green-300 text-gray-700 rounded-xl py-3 transition-colors text-sm"
            >
              عرض جميع الحجوزات ({pendingOrders.length})
            </button>
          )}
        </div>
      )}

      {/* Popular Tours */}
      <div className="px-4 mb-6">
        <h3 className="text-gray-800 mb-4">الجولات الأكثر طلباً</h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl p-4 text-white shadow-lg">
            <span className="text-3xl mb-2 block">🏜️</span>
            <p className="text-sm mb-1">سفاري صحراوي</p>
            <p className="text-xs opacity-90">من 350 ر.س</p>
          </div>
          <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl p-4 text-white shadow-lg">
            <span className="text-3xl mb-2 block">🏙️</span>
            <p className="text-sm mb-1">جولة المدينة</p>
            <p className="text-xs opacity-90">من 250 ر.س</p>
          </div>
          <div className="bg-gradient-to-br from-green-500 to-teal-600 rounded-2xl p-4 text-white shadow-lg">
            <span className="text-3xl mb-2 block">⛰️</span>
            <p className="text-sm mb-1">تسلق الجبال</p>
            <p className="text-xs opacity-90">من 300 ر.س</p>
          </div>
          <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-4 text-white shadow-lg">
            <span className="text-3xl mb-2 block">🕌</span>
            <p className="text-sm mb-1">التراث الثقافي</p>
            <p className="text-xs opacity-90">من 200 ر.س</p>
          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="px-4 mb-6">
        <div className="bg-gradient-to-br from-green-50 via-teal-50 to-green-50 rounded-2xl p-5 border border-green-200 shadow-sm">
          <div className="flex items-start gap-3 mb-4">
            <div className="bg-gradient-to-br from-green-500 to-teal-600 rounded-full w-12 h-12 flex items-center justify-center flex-shrink-0 shadow-md">
              <span className="text-2xl">✨</span>
            </div>
            <div>
              <h4 className="text-gray-800 mb-1">لماذا Safari Tour؟</h4>
              <p className="text-sm text-gray-600">تجربة سياحية لا تُنسى في المملكة</p>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <div className="w-6 h-6 bg-green-200 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-xs">✓</span>
              </div>
              <span>مرشدون سياحيون محترفون ومعتمدون</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <div className="w-6 h-6 bg-green-200 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-xs">✓</span>
              </div>
              <span>برامج متنوعة تناسب جميع الأعمار</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <div className="w-6 h-6 bg-green-200 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-xs">✓</span>
              </div>
              <span>أسعار تنافسية وشفافة بدون رسوم خفية</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <div className="w-6 h-6 bg-green-200 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-xs">✓</span>
              </div>
              <span>أمان وراحة طوال الرحلة</span>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="px-4 mb-6">
        <h3 className="text-gray-800 mb-4">آراء العملاء</h3>
        <div className="space-y-3">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-2">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-sm">⭐</span>
                ))}
              </div>
            </div>
            <p className="text-sm text-gray-700 mb-2">تجربة رائعة! السفاري الصحراوي كان مذهلاً والعشاء البدوي لذيذ جداً.</p>
            <p className="text-xs text-gray-500">أحمد المالكي - سفاري صحراوي</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-2">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-sm">⭐</span>
                ))}
              </div>
            </div>
            <p className="text-sm text-gray-700 mb-2">المرشد كان محترف جداً وأعطانا معلومات قيمة عن تاريخ المملكة.</p>
            <p className="text-xs text-gray-500">فاطمة السعيد - التراث الثقافي</p>
          </div>
        </div>
      </div>

      {/* CTA Banner */}
      <div className="px-4">
        <div className="bg-gradient-to-r from-green-600 to-teal-600 rounded-2xl p-6 text-white shadow-xl">
          <div className="flex items-center gap-4">
            <div className="bg-white/20 backdrop-blur-sm rounded-full w-16 h-16 flex items-center justify-center flex-shrink-0">
              <span className="text-4xl">🎁</span>
            </div>
            <div className="flex-1">
              <h4 className="text-white mb-1">عرض خاص!</h4>
              <p className="text-sm text-white/90 mb-3">احجز الآن واحصل على خصم 10% على أول جولة</p>
              <button
                onClick={onSelectService}
                className="bg-white text-green-700 px-6 py-2 rounded-lg text-sm hover:bg-green-50 transition-colors"
              >
                احجز الآن
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
