import { useState } from 'react';

interface ContactFormProps {
  onBack: () => void;
}

export function ContactForm({ onBack }: ContactFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // في التطبيق الحقيقي، سيتم إرسال البيانات إلى الخادم
    console.log('Form submitted:', formData);
    setSubmitted(true);
    
    // إعادة تعيين النموذج بعد 3 ثواني
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-6 transition-colors"
        >
          <span>→</span>
          <span>العودة للرئيسية</span>
        </button>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Form */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="text-center mb-8">
              <div className="bg-gradient-to-br from-green-100 to-teal-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">📧</span>
              </div>
              <h2 className="text-gray-800 mb-2">تواصل معنا</h2>
              <p className="text-gray-600">نحن هنا للإجابة على جميع استفساراتك</p>
            </div>

            {submitted ? (
              <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
                <span className="text-5xl mb-4 block">✅</span>
                <h3 className="text-green-800 mb-2">تم إرسال رسالتك بنجاح!</h3>
                <p className="text-green-700">سنتواصل معك في أقرب وقت ممكن</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-gray-700 mb-2">الاسم الكامل</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 transition-all"
                    placeholder="أدخل اسمك الكامل"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">البريد الإلكتروني</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 transition-all"
                    placeholder="example@email.com"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">رقم الجوال</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 transition-all"
                    placeholder="+966 5X XXX XXXX"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">الموضوع</label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 transition-all"
                  >
                    <option value="">اختر الموضوع</option>
                    <option value="booking">استفسار عن حجز</option>
                    <option value="support">دعم فني</option>
                    <option value="complaint">شكوى</option>
                    <option value="suggestion">اقتراح</option>
                    <option value="partnership">فرص شراكة</option>
                    <option value="other">أخرى</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">رسالتك</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 transition-all resize-none"
                    placeholder="اكتب رسالتك هنا..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-green-600 to-teal-600 text-white py-3 rounded-xl hover:shadow-lg transition-all"
                >
                  إرسال الرسالة
                </button>
              </form>
            )}
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            {/* Contact Details */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-gray-800 mb-6">معلومات التواصل</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="bg-green-100 rounded-full w-12 h-12 flex items-center justify-center flex-shrink-0">
                    <span className="text-xl">📧</span>
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm mb-1">البريد الإلكتروني</p>
                    <a href="mailto:info@safaritour.shop" className="text-gray-800 hover:text-green-600 transition-colors">
                      info@safaritour.shop
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center flex-shrink-0">
                    <span className="text-xl">📱</span>
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm mb-1">رقم الجوال</p>
                    <a href="tel:+966501234567" className="text-gray-800 hover:text-green-600 transition-colors">
                      +966 50 123 4567
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-purple-100 rounded-full w-12 h-12 flex items-center justify-center flex-shrink-0">
                    <span className="text-xl">📍</span>
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm mb-1">العنوان</p>
                    <p className="text-gray-800">الرياض، المملكة العربية السعودية</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-orange-100 rounded-full w-12 h-12 flex items-center justify-center flex-shrink-0">
                    <span className="text-xl">🕒</span>
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm mb-1">ساعات العمل</p>
                    <p className="text-gray-800">السبت - الخميس: 9:00 صباحاً - 6:00 مساءً</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-gray-800 mb-6">تابعنا على</h3>
              <div className="grid grid-cols-2 gap-4">
                <a
                  href="https://twitter.com/safaritour"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 bg-gray-50 hover:bg-blue-50 p-4 rounded-xl transition-colors"
                >
                  <span className="text-2xl">𝕏</span>
                  <span className="text-gray-700">تويتر</span>
                </a>
                <a
                  href="https://instagram.com/safaritour"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 bg-gray-50 hover:bg-pink-50 p-4 rounded-xl transition-colors"
                >
                  <span className="text-2xl">📷</span>
                  <span className="text-gray-700">إنستغرام</span>
                </a>
                <a
                  href="https://facebook.com/safaritour"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 bg-gray-50 hover:bg-blue-50 p-4 rounded-xl transition-colors"
                >
                  <span className="text-2xl">📘</span>
                  <span className="text-gray-700">فيسبوك</span>
                </a>
                <a
                  href="https://snapchat.com/safaritour"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 bg-gray-50 hover:bg-yellow-50 p-4 rounded-xl transition-colors"
                >
                  <span className="text-2xl">👻</span>
                  <span className="text-gray-700">سناب شات</span>
                </a>
              </div>
            </div>

            {/* Developed By */}
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl shadow-lg p-8 border border-blue-100">
              <h3 className="text-gray-800 mb-4">تم التطوير بواسطة</h3>
              <a
                href="https://hoskadev.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 bg-white p-4 rounded-xl hover:shadow-lg transition-all group"
              >
                <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl p-3">
                  <span className="text-2xl">💻</span>
                </div>
                <div className="flex-1">
                  <h4 className="text-gray-800 group-hover:text-blue-600 transition-colors">Hoska Dev</h4>
                  <p className="text-sm text-gray-600">شركة تطوير البرمجيات</p>
                </div>
                <span className="text-2xl group-hover:translate-x-2 transition-transform">←</span>
              </a>
              <div className="mt-4 flex gap-3">
                <a
                  href="https://twitter.com/hoskadev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-white p-3 rounded-lg hover:bg-blue-50 transition-colors text-center"
                >
                  <span className="text-xl">𝕏</span>
                </a>
                <a
                  href="https://linkedin.com/company/hoskadev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-white p-3 rounded-lg hover:bg-blue-50 transition-colors text-center"
                >
                  <span className="text-xl">💼</span>
                </a>
                <a
                  href="https://github.com/hoskadev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-white p-3 rounded-lg hover:bg-gray-100 transition-colors text-center"
                >
                  <span className="text-xl">🐙</span>
                </a>
              </div>
            </div>

            {/* FAQ */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-gray-800 mb-6">أسئلة شائعة</h3>
              <div className="space-y-4">
                <details className="group">
                  <summary className="cursor-pointer text-gray-700 hover:text-green-600 transition-colors py-2 flex items-center justify-between">
                    <span>كم يستغرق الرد على الرسائل؟</span>
                    <span className="text-xl group-open:rotate-180 transition-transform">⌄</span>
                  </summary>
                  <p className="text-gray-600 text-sm mt-2 pr-4">
                    نقوم بالرد على جميع الرسائل خلال 24 ساعة في أيام العمل
                  </p>
                </details>
                <details className="group">
                  <summary className="cursor-pointer text-gray-700 hover:text-green-600 transition-colors py-2 flex items-center justify-between">
                    <span>هل يمكنني إلغاء الحجز؟</span>
                    <span className="text-xl group-open:rotate-180 transition-transform">⌄</span>
                  </summary>
                  <p className="text-gray-600 text-sm mt-2 pr-4">
                    نعم، يمكنك الإلغاء المجاني قبل 48 ساعة من موعد الجولة
                  </p>
                </details>
                <details className="group">
                  <summary className="cursor-pointer text-gray-700 hover:text-green-600 transition-colors py-2 flex items-center justify-between">
                    <span>هل التطبيق متوفر للتحميل؟</span>
                    <span className="text-xl group-open:rotate-180 transition-transform">⌄</span>
                  </summary>
                  <p className="text-gray-600 text-sm mt-2 pr-4">
                    نعم، التطبيق متوفر على App Store وGoogle Play
                  </p>
                </details>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
