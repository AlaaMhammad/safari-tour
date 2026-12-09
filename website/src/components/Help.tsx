interface HelpProps {
  onBack: () => void;
}

export function Help({ onBack }: HelpProps) {
  return (
    <div className="p-4 pb-24" dir="rtl">
      <div className="mb-6 mt-2 flex items-center gap-3">
        <button
          onClick={onBack}
          className="text-gray-600 hover:text-gray-800"
        >
          <span className="text-2xl">→</span>
        </button>
        <h2 className="text-gray-800">المساعدة والدعم</h2>
      </div>

      <div className="space-y-4">
        {/* Contact Options */}
        <div className="bg-gradient-to-r from-green-700 via-green-600 to-teal-600 rounded-2xl p-5 text-white shadow-lg">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-3xl">🏜️</span>
            <h3 className="text-white">هل تحتاج مساعدة؟</h3>
          </div>
          <p className="text-sm text-white/90 mb-4">نحن هنا لمساعدتك في تنظيم رحلتك السياحية على مدار الساعة</p>
          <div className="grid grid-cols-2 gap-3">
            <a href="tel:+966555123456" className="bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-xl py-3 flex flex-col items-center gap-1 transition-all">
              <span className="text-2xl">📞</span>
              <span className="text-xs text-white">اتصل بنا</span>
            </a>
            <a href="https://wa.me/966555123456" target="_blank" rel="noopener noreferrer" className="bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-xl py-3 flex flex-col items-center gap-1 transition-all">
              <span className="text-2xl">💬</span>
              <span className="text-xs text-white">واتساب</span>
            </a>
          </div>
        </div>

        {/* FAQ */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <h3 className="text-gray-800 mb-3">الأسئلة الشائعة</h3>
          <div className="space-y-3">
            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-green-50 rounded-lg hover:bg-green-100 border border-green-100">
                كيف أحجز جولة سياحية؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                يمكنك حجز جولة سياحية من خلال الضغط على زر "حجز جولة" في الشريط السفلي، ثم اختيار نوع الجولة (سفاري صحراوي، جولة المدينة، تسلق الجبال، التراث الثقافي، أو رياضات المغامرة) وملء عدد الأشخاص والتاريخ ونقطة الانطلاق.
              </p>
            </details>
            
            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-green-50 rounded-lg hover:bg-green-100 border border-green-100">
                ما هي أنواع الجولات المتوفرة؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                نوفر 5 أنواع من الجولات: سفاري صحراوي (مغامرة صحراوية مع عشاء بدوي)، جولة المدينة (معالم تاريخية وحديثة)، تسلق الجبال (رحلات استكشافية)، التراث الثقافي (مواقع أثرية وتاريخية)، ورياضات المغامرة (أنشطة مائية ومثيرة).
              </p>
            </details>
            
            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-green-50 rounded-lg hover:bg-green-100 border border-green-100">
                هل يمكنني إلغاء الحجز؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                نعم، يمكنك إلغاء الحجز قبل 48 ساعة من موعد الجولة دون أي رسوم إضافية. الإلغاء بعد ذلك قد يتطلب رسوم حسب السياسة.
              </p>
            </details>
            
            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-green-50 rounded-lg hover:bg-green-100 border border-green-100">
                ما هي طرق الدفع المتاحة؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                حالياً نوفر الدفع النقدي عند بدء الجولة. السعر النهائي يشمل جميع الخدمات والمرافق.
              </p>
            </details>

            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-green-50 rounded-lg hover:bg-green-100 border border-green-100">
                كم تستغرق الجولة؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                مدة الجولة تختلف حسب النوع: جولة المدينة والتراث الثقافي (4-5 ساعات)، سفاري صحراوي (6 ساعات)، تسلق الجبال (7-8 ساعات)، ورياضات المغامرة (5-7 ساعات). سيتم إبلاغك بالمدة المحددة عند الحجز.
              </p>
            </details>

            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-green-50 rounded-lg hover:bg-green-100 border border-green-100">
                هل السعر يشمل النقل والوجبات؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                نعم، جميع أسعارنا تشمل النقل من وإلى نقطة الانطلاق، المرشد السياحي، والوجبات (حسب نوع الجولة). كما نوفر مياه ومشروبات طوال الرحلة.
              </p>
            </details>

            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-green-50 rounded-lg hover:bg-green-100 border border-green-100">
                هل الجولات مناسبة للعائلات؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                نعم، معظم جولاتنا مناسبة للعائلات والأطفال. جولة المدينة والتراث الثقافي وسفاري صحراوي مثالية للعائلات. بعض الأنشطة مثل تسلق الجبال قد تتطلب مستوى لياقة معين.
              </p>
            </details>
          </div>
        </div>

        {/* Contact Info */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <h3 className="text-gray-800 mb-3">معلومات التواصل</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm">
              <span className="text-xl">📧</span>
              <div>
                <p className="text-gray-600">البريد الإلكتروني</p>
                <p className="text-gray-800">support@safaritour.shop</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span className="text-xl">📱</span>
              <div>
                <p className="text-gray-600">رقم الجوال</p>
                <p className="text-gray-800">+966 555 123 456</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span className="text-xl">🌐</span>
              <div>
                <p className="text-gray-600">الموقع الإلكتروني</p>
                <a href="https://safaritour.shop" target="_blank" rel="noopener noreferrer" className="text-green-700 hover:text-green-800 hover:underline">
                  safaritour.shop
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Working Hours */}
        <div className="bg-green-50 rounded-xl p-4 border border-green-200">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xl">🕐</span>
            <h3 className="text-gray-800">ساعات العمل</h3>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">السبت - الخميس</span>
              <span className="text-gray-800">8:00 ص - 10:00 م</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">الجمعة</span>
              <span className="text-gray-800">2:00 م - 10:00 م</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
