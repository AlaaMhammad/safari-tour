interface TermsProps {
  onBack: () => void;
}

export function Terms({ onBack }: TermsProps) {
  return (
    <div className="p-4 pb-24 bg-gray-50 min-h-screen" dir="rtl">
      <div className="mb-6 mt-2 flex items-center gap-3">
        <button
          onClick={onBack}
          className="text-gray-600 hover:text-gray-800"
        >
          <span className="text-2xl">→</span>
        </button>
        <h2 className="text-gray-800">شروط الاستخدام</h2>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="space-y-6">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <p className="text-sm text-green-900">
              <strong>آخر تحديث:</strong> 14 ديسمبر 2024
            </p>
            <p className="text-sm text-green-800 mt-2">
              مرحباً بك في Safari Tour. باستخدامك لهذا التطبيق، فإنك توافق على الالتزام بالشروط والأحكام التالية.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">1. قبول الشروط</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              باستخدام تطبيق Safari Tour، فإنك توافق على هذه الشروط وسياسة الخصوصية. إذا كنت لا توافق على أي من هذه الشروط، يرجى عدم استخدام التطبيق.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">2. الخدمات المقدمة</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              Safari Tour هو تطبيق لحجز الجولات السياحية في المملكة العربية السعودية. نوفر:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>جولات سفاري صحراوي مع أنشطة وعشاء بدوي</li>
              <li>جولات المدن والمعالم التاريخية والحديثة</li>
              <li>رحلات تسلق الجبال والاستكشاف</li>
              <li>جولات التراث الثقافي والمواقع الأثرية</li>
              <li>رياضات المغامرة والأنشطة المائية</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">3. التسجيل والحساب</h3>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>يجب أن يكون عمرك 18 عاماً أو أكثر للتسجيل</li>
              <li>يجب تقديم معلومات صحيحة ودقيقة عند التسجيل</li>
              <li>أنت مسؤول عن الحفاظ على سرية كلمة المرور الخاصة بك</li>
              <li>أنت مسؤول عن جميع الأنشطة التي تحدث ضمن حسابك</li>
              <li>يجب إخطارنا فوراً بأي استخدام غير مصرح به لحسابك</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">4. الحجز والدفع</h3>
            <div className="space-y-2">
              <p className="text-sm text-gray-600 leading-relaxed">
                <strong className="text-gray-800">أ. إتمام الحجز:</strong>
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                <li>يجب ملء جميع تفاصيل الحجز المطلوبة بدقة</li>
                <li>الحجز يعتبر مؤكداً بعد استلام إشعار التأكيد</li>
                <li>نحتفظ بالحق في رفض أو إلغاء أي حجز</li>
              </ul>

              <p className="text-sm text-gray-600 leading-relaxed mt-3">
                <strong className="text-gray-800">ب. الأسعار:</strong>
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                <li>جميع الأسعار مُعلنة بالريال السعودي</li>
                <li>الأسعار قابلة للتغيير دون إشعار مسبق</li>
                <li>السعر المؤكد هو السعر وقت الحجز</li>
                <li>الأسعار تشمل النقل والمرشد السياحي والوجبات (حسب نوع الجولة)</li>
              </ul>

              <p className="text-sm text-gray-600 leading-relaxed mt-3">
                <strong className="text-gray-800">ج. طرق الدفع:</strong>
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                <li>حالياً نقبل الدفع النقدي فقط عند بدء الجولة</li>
                <li>قريباً سنضيف طرق دفع إلكترونية آمنة</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">5. الإلغاء والاسترداد</h3>
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-3">
              <p className="text-sm text-yellow-900">
                <strong>سياسة الإلغاء:</strong>
              </p>
            </div>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li><strong>قبل 48 ساعة:</strong> إلغاء مجاني بدون أي رسوم</li>
              <li><strong>24-48 ساعة:</strong> رسوم إلغاء 25% من قيمة الحجز</li>
              <li><strong>أقل من 24 ساعة:</strong> رسوم إلغاء 50% من قيمة الحجز</li>
              <li><strong>عدم الحضور:</strong> لا يحق لك استرداد المبلغ</li>
              <li>في حالة الإلغاء من طرفنا (ظروف جوية، إلخ)، يتم استرداد كامل المبلغ</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">6. السلوك والمسؤولية</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              <strong className="text-gray-800">يجب عليك:</strong>
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>احترام المرشدين السياحيين والمشاركين الآخرين</li>
              <li>اتباع تعليمات المرشد السياحي والإرشادات الأمنية</li>
              <li>الحفاظ على المعدات المقدمة وإعادتها بحالة جيدة</li>
              <li>عدم القيام بأي أنشطة غير قانونية أو خطرة</li>
              <li>احترام البيئة والمواقع التاريخية</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">7. إخلاء المسؤولية</h3>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>المشاركة في الجولات على مسؤوليتك الخاصة</li>
              <li>نوصي بالتأمين الصحي والسفر</li>
              <li>لسنا مسؤولين عن الإصابات الشخصية أو فقدان الممتلكات</li>
              <li>قد يتم تعديل أو إلغاء الجولات بسبب الظروف الجوية أو الأمنية</li>
              <li>نحن لا نضمن توفر جميع الخدمات في جميع الأوقات</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">8. الحالات الصحية والقيود</h3>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>يجب إبلاغنا بأي حالات صحية أو قيود جسدية قبل الحجز</li>
              <li>بعض الجولات قد تتطلب مستوى لياقة معين</li>
              <li>نحتفظ بالحق في رفض المشاركة إذا كانت صحتك معرضة للخطر</li>
              <li>الحوامل وكبار السن يجب عليهم استشارة الطبيب قبل المشاركة</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">9. الملكية الفكرية</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              جميع المحتويات في التطبيق (نصوص، صور، شعارات) محمية بحقوق الملكية الفكرية. لا يحق لك نسخها أو توزيعها دون إذن كتابي منا.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">10. التصوير والنشر</h3>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>قد نلتقط صوراً وفيديوهات خلال الجولات لأغراض تسويقية</li>
              <li>بمشاركتك، فإنك توافق على استخدام صورك في المواد الترويجية</li>
              <li>يمكنك طلب عدم نشر صورك بإبلاغنا مسبقاً</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">11. التعديلات على الشروط</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              نحتفظ بالحق في تعديل هذه الشروط في أي وقت. التعديلات تصبح سارية فور نشرها. استمرارك في استخدام التطبيق يعني قبولك للشروط المعدلة.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">12. القانون الساري</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              تخضع هذه الشروط لأنظمة وقوانين المملكة العربية السعودية. أي نزاع ينشأ عن استخدام التطبيق يحل وفقاً للقوانين السعودية.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">13. اتصل بنا</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              لأي أسئلة أو استفسارات حول شروط الاستخدام، يرجى التواصل معنا:
            </p>
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <p className="text-sm text-gray-700"><strong>البريد الإلكتروني:</strong> support@safaritour.shop</p>
              <p className="text-sm text-gray-700 mt-1"><strong>الجوال:</strong> +966 555 123 456</p>
              <p className="text-sm text-gray-700 mt-1"><strong>الموقع:</strong> safaritour.shop</p>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-4">
            <p className="text-xs text-gray-500 text-center">
              Safari Tour - جميع الحقوق محفوظة © 2024
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
