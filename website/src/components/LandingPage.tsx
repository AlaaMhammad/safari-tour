import { useState } from 'react';
import { BlogPost } from './BlogPost';
import { ContactForm } from './ContactForm';

interface LandingPageProps {
  onGetStarted: () => void;
}

type Screen = 'home' | 'blog' | 'contact' | 'blog-post-1' | 'blog-post-2' | 'blog-post-3';

export function LandingPage({ onGetStarted }: LandingPageProps) {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');

  if (currentScreen === 'blog-post-1') {
    return <BlogPost postId={1} onBack={() => setCurrentScreen('blog')} />;
  }

  if (currentScreen === 'blog-post-2') {
    return <BlogPost postId={2} onBack={() => setCurrentScreen('blog')} />;
  }

  if (currentScreen === 'blog-post-3') {
    return <BlogPost postId={3} onBack={() => setCurrentScreen('blog')} />;
  }

  if (currentScreen === 'contact') {
    return <ContactForm onBack={() => setCurrentScreen('home')} />;
  }

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-b border-gray-200 z-50 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-3xl">🏜️</span>
              <h1 className="text-green-700">Safari Tour</h1>
            </div>
            <div className="hidden md:flex items-center gap-6">
              <button
                onClick={() => setCurrentScreen('home')}
                className={`transition-colors ${
                  currentScreen === 'home' ? 'text-green-700' : 'text-gray-700 hover:text-green-600'
                }`}
              >
                الرئيسية
              </button>
              <button
                onClick={() => setCurrentScreen('blog')}
                className={`transition-colors ${
                  currentScreen === 'blog' ? 'text-green-700' : 'text-gray-700 hover:text-green-600'
                }`}
              >
                المدونة
              </button>
              <button
                onClick={() => setCurrentScreen('contact')}
                className={`transition-colors ${
                  currentScreen === 'contact' ? 'text-green-700' : 'text-gray-700 hover:text-green-600'
                }`}
              >
                تواصل معنا
              </button>
              <button
                onClick={onGetStarted}
                className="bg-gradient-to-r from-green-600 to-teal-600 text-white px-6 py-2 rounded-full hover:shadow-lg transition-all"
              >
                ابدأ الآن
              </button>
            </div>
            {/* Mobile Menu Button */}
            <button className="md:hidden text-gray-700">
              <span className="text-2xl">☰</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      {currentScreen === 'home' && (
        <div className="pt-20">
          <section className="relative bg-gradient-to-br from-green-600 via-teal-600 to-green-700 text-white py-20 px-4 overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -mr-48 -mt-48"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full -ml-32 -mb-32"></div>
            
            <div className="max-w-6xl mx-auto relative z-10">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <div className="inline-block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
                    <span className="text-sm">🚀 اكتشف السياحة بطريقة جديدة</span>
                  </div>
                  <h2 className="text-white mb-4">استكشف جمال المملكة مع Safari Tour</h2>
                  <p className="text-white/90 text-lg mb-8 leading-relaxed">
                    تطبيق سياحي متكامل يوفر لك أفضل الجولات السياحية في المملكة العربية السعودية مع مرشدين محترفين وأسعار تنافسية
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <button
                      onClick={onGetStarted}
                      className="bg-white text-green-700 px-8 py-3 rounded-full hover:shadow-2xl transition-all flex items-center gap-2"
                    >
                      <span>ابدأ التجربة الآن</span>
                      <span>←</span>
                    </button>
                    <button
                      onClick={() => {
                        const downloadSection = document.getElementById('download');
                        downloadSection?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="bg-white/20 backdrop-blur-sm border-2 border-white text-white px-8 py-3 rounded-full hover:bg-white/30 transition-all"
                    >
                      حمّل التطبيق
                    </button>
                  </div>
                  <div className="flex items-center gap-8 mt-12">
                    <div className="text-center">
                      <div className="text-3xl mb-1">5000+</div>
                      <div className="text-sm text-white/80">عميل سعيد</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl mb-1">4.9/5</div>
                      <div className="text-sm text-white/80">تقييم التطبيق</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl mb-1">50+</div>
                      <div className="text-sm text-white/80">وجهة سياحية</div>
                    </div>
                  </div>
                </div>
                <div className="hidden md:block">
                  <div className="relative">
                    <div className="bg-white/20 backdrop-blur-sm rounded-3xl p-8 border border-white/30">
                      <div className="bg-white rounded-2xl p-6 shadow-2xl">
                        <div className="text-6xl mb-4 text-center">📱</div>
                        <h3 className="text-gray-800 text-center mb-4">تطبيق Safari Tour</h3>
                        <div className="space-y-3">
                          <div className="flex items-center gap-3 text-gray-700">
                            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                              <span className="text-sm">✓</span>
                            </div>
                            <span className="text-sm">حجز سريع وسهل</span>
                          </div>
                          <div className="flex items-center gap-3 text-gray-700">
                            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                              <span className="text-sm">✓</span>
                            </div>
                            <span className="text-sm">مرشدون معتمدون</span>
                          </div>
                          <div className="flex items-center gap-3 text-gray-700">
                            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                              <span className="text-sm">✓</span>
                            </div>
                            <span className="text-sm">أسعار شفافة</span>
                          </div>
                          <div className="flex items-center gap-3 text-gray-700">
                            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                              <span className="text-sm">✓</span>
                            </div>
                            <span className="text-sm">دعم فني 24/7</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Features Section */}
          <section className="py-20 px-4 bg-gray-50">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-gray-800 mb-4">لماذا Safari Tour؟</h2>
                <p className="text-gray-600 max-w-2xl mx-auto">
                  نوفر لك تجربة سياحية فريدة مع أفضل الخدمات والمرشدين المحترفين
                </p>
              </div>
              <div className="grid md:grid-cols-3 gap-8">
                <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
                  <div className="bg-gradient-to-br from-green-100 to-teal-100 rounded-full w-16 h-16 flex items-center justify-center mb-6 mx-auto">
                    <span className="text-3xl">🎯</span>
                  </div>
                  <h3 className="text-gray-800 text-center mb-3">حجز سهل وسريع</h3>
                  <p className="text-gray-600 text-center leading-relaxed">
                    احجز جولتك السياحية في دقائق معدودة من خلال واجهة سهلة الاستخدام
                  </p>
                </div>
                <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
                  <div className="bg-gradient-to-br from-blue-100 to-cyan-100 rounded-full w-16 h-16 flex items-center justify-center mb-6 mx-auto">
                    <span className="text-3xl">👨‍🏫</span>
                  </div>
                  <h3 className="text-gray-800 text-center mb-3">مرشدون محترفون</h3>
                  <p className="text-gray-600 text-center leading-relaxed">
                    مرشدون سياحيون معتمدون ومدربون لتقديم أفضل تجربة سياحية
                  </p>
                </div>
                <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
                  <div className="bg-gradient-to-br from-orange-100 to-red-100 rounded-full w-16 h-16 flex items-center justify-center mb-6 mx-auto">
                    <span className="text-3xl">💰</span>
                  </div>
                  <h3 className="text-gray-800 text-center mb-3">أسعار تنافسية</h3>
                  <p className="text-gray-600 text-center leading-relaxed">
                    أسعار شفافة وتنافسية بدون رسوم خفية مع خيارات دفع متعددة
                  </p>
                </div>
                <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
                  <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-full w-16 h-16 flex items-center justify-center mb-6 mx-auto">
                    <span className="text-3xl">🗺️</span>
                  </div>
                  <h3 className="text-gray-800 text-center mb-3">وجهات متنوعة</h3>
                  <p className="text-gray-600 text-center leading-relaxed">
                    أكثر من 50 وجهة سياحية مختلفة في جميع أنحاء المملكة
                  </p>
                </div>
                <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
                  <div className="bg-gradient-to-br from-yellow-100 to-orange-100 rounded-full w-16 h-16 flex items-center justify-center mb-6 mx-auto">
                    <span className="text-3xl">🛡️</span>
                  </div>
                  <h3 className="text-gray-800 text-center mb-3">أمان وراحة</h3>
                  <p className="text-gray-600 text-center leading-relaxed">
                    نضمن لك رحلة آمنة ومريحة مع أعلى معايير السلامة
                  </p>
                </div>
                <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
                  <div className="bg-gradient-to-br from-green-100 to-emerald-100 rounded-full w-16 h-16 flex items-center justify-center mb-6 mx-auto">
                    <span className="text-3xl">📞</span>
                  </div>
                  <h3 className="text-gray-800 text-center mb-3">دعم فني مستمر</h3>
                  <p className="text-gray-600 text-center leading-relaxed">
                    فريق دعم متاح على مدار الساعة للإجابة على استفساراتك
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Tours Section */}
          <section className="py-20 px-4 bg-white">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-gray-800 mb-4">جولاتنا السياحية</h2>
                <p className="text-gray-600 max-w-2xl mx-auto">
                  اختر من بين مجموعة متنوعة من الجولات السياحية المميزة
                </p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl p-6 text-white shadow-xl hover:scale-105 transition-transform cursor-pointer">
                  <span className="text-5xl mb-4 block">🏜️</span>
                  <h3 className="text-white mb-2">سفاري صحراوي</h3>
                  <p className="text-sm text-white/90 mb-4">
                    استمتع بتجربة السفاري الصحراوي مع عشاء بدوي تقليدي
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">من 350 ر.س</span>
                    <span className="text-2xl">→</span>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl p-6 text-white shadow-xl hover:scale-105 transition-transform cursor-pointer">
                  <span className="text-5xl mb-4 block">🏙️</span>
                  <h3 className="text-white mb-2">جولة المدينة</h3>
                  <p className="text-sm text-white/90 mb-4">
                    اكتشف أهم المعالم السياحية في المدن السعودية
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">من 250 ر.س</span>
                    <span className="text-2xl">→</span>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-green-500 to-teal-600 rounded-2xl p-6 text-white shadow-xl hover:scale-105 transition-transform cursor-pointer">
                  <span className="text-5xl mb-4 block">⛰️</span>
                  <h3 className="text-white mb-2">تسلق الجبال</h3>
                  <p className="text-sm text-white/90 mb-4">
                    مغامرة تسلق الجبال في أجمل المناطق الجبلية
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">من 300 ر.س</span>
                    <span className="text-2xl">→</span>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-6 text-white shadow-xl hover:scale-105 transition-transform cursor-pointer">
                  <span className="text-5xl mb-4 block">🕌</span>
                  <h3 className="text-white mb-2">التراث الثقافي</h3>
                  <p className="text-sm text-white/90 mb-4">
                    جولة في المواقع التراثية والتاريخية العريقة
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">من 200 ر.س</span>
                    <span className="text-2xl">→</span>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-yellow-500 to-orange-600 rounded-2xl p-6 text-white shadow-xl hover:scale-105 transition-transform cursor-pointer">
                  <span className="text-5xl mb-4 block">🏄</span>
                  <h3 className="text-white mb-2">رياضات المغامرة</h3>
                  <p className="text-sm text-white/90 mb-4">
                    رياضات مائية ومغامرات شاطئية مثيرة
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">من 400 ر.س</span>
                    <span className="text-2xl">→</span>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 text-white shadow-xl hover:scale-105 transition-transform cursor-pointer">
                  <span className="text-5xl mb-4 block">🌅</span>
                  <h3 className="text-white mb-2">رحلات خاصة</h3>
                  <p className="text-sm text-white/90 mb-4">
                    رحلات مخصصة حسب احتياجاتك ورغباتك
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">حسب الطلب</span>
                    <span className="text-2xl">→</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Testimonials Section */}
          <section className="py-20 px-4 bg-gradient-to-br from-green-50 via-teal-50 to-green-50">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-gray-800 mb-4">آراء عملائنا</h2>
                <p className="text-gray-600 max-w-2xl mx-auto">
                  اكتشف تجارب عملائنا السعداء مع Safari Tour
                </p>
              </div>
              <div className="grid md:grid-cols-3 gap-8">
                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-yellow-400 text-xl">⭐</span>
                    ))}
                  </div>
                  <p className="text-gray-700 mb-4 leading-relaxed">
                    "تجربة رائعة ومميزة! السفاري الصحراوي كان أكثر من رائع، المرشد كان محترف جداً والعشاء البدوي لذيذ. أنصح الجميع بتجربة Safari Tour!"
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-teal-500 rounded-full flex items-center justify-center text-white">
                      أ.م
                    </div>
                    <div>
                      <p className="text-gray-800">أحمد المالكي</p>
                      <p className="text-sm text-gray-500">سفاري صحراوي</p>
                    </div>
                  </div>
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-yellow-400 text-xl">⭐</span>
                    ))}
                  </div>
                  <p className="text-gray-700 mb-4 leading-relaxed">
                    "المرشد السياحي كان على دراية واسعة بتاريخ المملكة وأعطانا معلومات قيمة جداً. التطبيق سهل الاستخدام والأسعار ممتازة."
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-full flex items-center justify-center text-white">
                      ف.س
                    </div>
                    <div>
                      <p className="text-gray-800">فاطمة السعيد</p>
                      <p className="text-sm text-gray-500">التراث الثقافي</p>
                    </div>
                  </div>
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-yellow-400 text-xl">⭐</span>
                    ))}
                  </div>
                  <p className="text-gray-700 mb-4 leading-relaxed">
                    "رحلة تسلق الجبال كانت مغامرة لا تُنسى! كل شيء كان منظم بشكل احترافي والسلامة كانت الأولوية. شكراً Safari Tour!"
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center text-white">
                      م.ع
                    </div>
                    <div>
                      <p className="text-gray-800">محمد العتيبي</p>
                      <p className="text-sm text-gray-500">تسلق الجبال</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Download Section */}
          <section id="download" className="py-20 px-4 bg-white">
            <div className="max-w-6xl mx-auto">
              <div className="bg-gradient-to-r from-green-600 to-teal-600 rounded-3xl p-12 text-white shadow-2xl">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                  <div>
                    <h2 className="text-white mb-4">حمّل التطبيق الآن</h2>
                    <p className="text-white/90 text-lg mb-8 leading-relaxed">
                      احصل على Safari Tour على هاتفك وابدأ رحلتك السياحية اليوم
                    </p>
                    <div className="space-y-4">
                      <button className="w-full md:w-auto bg-black text-white px-8 py-4 rounded-xl hover:bg-gray-900 transition-colors flex items-center justify-center gap-3">
                        <span className="text-3xl">🍎</span>
                        <div className="text-right">
                          <div className="text-xs">متوفر على</div>
                          <div>App Store</div>
                        </div>
                      </button>
                      <button className="w-full md:w-auto bg-black text-white px-8 py-4 rounded-xl hover:bg-gray-900 transition-colors flex items-center justify-center gap-3">
                        <span className="text-3xl">🤖</span>
                        <div className="text-right">
                          <div className="text-xs">متوفر على</div>
                          <div>Google Play</div>
                        </div>
                      </button>
                    </div>
                    <div className="mt-8 flex items-center gap-6">
                      <div>
                        <div className="text-2xl mb-1">1M+</div>
                        <div className="text-sm text-white/80">تحميل</div>
                      </div>
                      <div>
                        <div className="text-2xl mb-1">4.9/5</div>
                        <div className="text-sm text-white/80">تقييم</div>
                      </div>
                      <div>
                        <div className="text-2xl mb-1">50k+</div>
                        <div className="text-sm text-white/80">مراجعة</div>
                      </div>
                    </div>
                  </div>
                  <div className="hidden md:block">
                    <div className="text-center">
                      <div className="text-9xl mb-4">📱</div>
                      <p className="text-white/80">متاح على iOS & Android</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Developed By Section */}
          <section className="py-16 px-4 bg-gray-50 border-t border-gray-200">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-8">
                <p className="text-gray-600 mb-4">تم التطوير بواسطة</p>
                <a
                  href="https://hoskadev.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-white px-8 py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all group"
                >
                  <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl p-3">
                    <span className="text-2xl">💻</span>
                  </div>
                  <div className="text-right">
                    <h3 className="text-gray-800 group-hover:text-blue-600 transition-colors">Hoska Dev</h3>
                    <p className="text-sm text-gray-600">شركة تطوير البرمجيات</p>
                  </div>
                  <span className="text-2xl group-hover:translate-x-2 transition-transform">←</span>
                </a>
              </div>
              <div className="flex justify-center gap-4">
                <a
                  href="https://twitter.com/hoskadev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md hover:shadow-lg transition-all hover:scale-110"
                >
                  <span className="text-xl">𝕏</span>
                </a>
                <a
                  href="https://linkedin.com/company/hoskadev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md hover:shadow-lg transition-all hover:scale-110"
                >
                  <span className="text-xl">💼</span>
                </a>
                <a
                  href="https://github.com/hoskadev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md hover:shadow-lg transition-all hover:scale-110"
                >
                  <span className="text-xl">🐙</span>
                </a>
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer className="bg-gray-900 text-white py-12 px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-4 gap-8 mb-8">
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-2xl">🏜️</span>
                    <h3 className="text-white">Safari Tour</h3>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    استكشف جمال المملكة العربية السعودية مع أفضل خدمات السياحة والمرشدين المحترفين
                  </p>
                </div>
                <div>
                  <h4 className="text-white mb-4">روابط سريعة</h4>
                  <ul className="space-y-2 text-sm">
                    <li>
                      <button onClick={() => setCurrentScreen('home')} className="text-gray-400 hover:text-white transition-colors">
                        الرئيسية
                      </button>
                    </li>
                    <li>
                      <button onClick={() => setCurrentScreen('blog')} className="text-gray-400 hover:text-white transition-colors">
                        المدونة
                      </button>
                    </li>
                    <li>
                      <button onClick={() => setCurrentScreen('contact')} className="text-gray-400 hover:text-white transition-colors">
                        تواصل معنا
                      </button>
                    </li>
                    <li>
                      <button onClick={onGetStarted} className="text-gray-400 hover:text-white transition-colors">
                        ابدأ الآن
                      </button>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-white mb-4">الجولات</h4>
                  <ul className="space-y-2 text-sm text-gray-400">
                    <li>🏜️ سفاري صحراوي</li>
                    <li>🏙️ جولة المدينة</li>
                    <li>⛰️ تسلق الجبال</li>
                    <li>🕌 التراث الثقافي</li>
                    <li>🏄 رياضات المغامرة</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-white mb-4">تواصل معنا</h4>
                  <ul className="space-y-2 text-sm text-gray-400">
                    <li>📧 info@safaritour.shop</li>
                    <li>📱 +966 50 123 4567</li>
                    <li>📍 الرياض، المملكة العربية السعودية</li>
                  </ul>
                </div>
              </div>
              <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
                <p>© 2024 Safari Tour. جميع الحقوق محفوظة</p>
                <p className="mt-2">
                  تطوير بواسطة{' '}
                  <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 transition-colors">
                    Hoska Dev
                  </a>
                </p>
              </div>
            </div>
          </footer>
        </div>
      )}

      {/* Blog Section */}
      {currentScreen === 'blog' && (
        <div className="pt-20 pb-12">
          <div className="max-w-4xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-gray-800 mb-4">مدونة Safari Tour</h2>
              <p className="text-gray-600">مقالات تقنية ونصائح من فريق التطوير</p>
            </div>
            <div className="space-y-6">
              <button
                onClick={() => setCurrentScreen('blog-post-1')}
                className="w-full bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all text-right"
              >
                <div className="bg-gradient-to-r from-blue-100 to-purple-100 rounded-xl p-4 mb-4">
                  <span className="text-4xl">⚛️</span>
                </div>
                <h3 className="text-gray-800 mb-2">دليل شامل لبناء تطبيقات الويب التفاعلية باستخدام React وTypeScript</h3>
                <p className="text-gray-600 mb-4">
                  تعرف على كيفية بناء تطبيقات ويب حديثة وتفاعلية باستخدام React وTypeScript مع أفضل الممارسات...
                </p>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>📅 14 ديسمبر 2024</span>
                  <span className="text-blue-600">اقرأ المزيد ←</span>
                </div>
              </button>

              <button
                onClick={() => setCurrentScreen('blog-post-2')}
                className="w-full bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all text-right"
              >
                <div className="bg-gradient-to-r from-green-100 to-teal-100 rounded-xl p-4 mb-4">
                  <span className="text-4xl">📱</span>
                </div>
                <h3 className="text-gray-800 mb-2">أفضل ممارسات تطوير تطبيقات الجوال Progressive Web Apps</h3>
                <p className="text-gray-600 mb-4">
                  اكتشف كيف تطور تطبيقات ويب تقدمية تعمل مثل التطبيقات الأصلية على جميع الأجهزة...
                </p>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>📅 12 ديسمبر 2024</span>
                  <span className="text-green-600">اقرأ المزيد ←</span>
                </div>
              </button>

              <button
                onClick={() => setCurrentScreen('blog-post-3')}
                className="w-full bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all text-right"
              >
                <div className="bg-gradient-to-r from-orange-100 to-red-100 rounded-xl p-4 mb-4">
                  <span className="text-4xl">🎯</span>
                </div>
                <h3 className="text-gray-800 mb-2">كيف تختار الشركة المناسبة لتطوير تطبيقك: دليل شامل</h3>
                <p className="text-gray-600 mb-4">
                  دليل كامل لمساعدتك في اختيار أفضل شركة تطوير برمجيات لمشروعك القادم...
                </p>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>📅 10 ديسمبر 2024</span>
                  <span className="text-orange-600">اقرأ المزيد ←</span>
                </div>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
