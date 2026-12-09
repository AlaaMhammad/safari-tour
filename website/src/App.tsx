import { useState, useEffect } from 'react';
import { LandingPage } from './components/LandingPage';
import { LoginScreen } from './components/LoginScreen';
import { HomeScreen } from './components/HomeScreen';
import { ServiceSelection } from './components/ServiceSelection';
import { OrderForm } from './components/OrderForm';
import { OrderHistory } from './components/OrderHistory';
import { Profile } from './components/Profile';
import { ForgotPassword } from './components/ForgotPassword';
import { SignUp } from './components/SignUp';
import { AccountInfo } from './components/AccountInfo';
import { Settings } from './components/Settings';
import { Help } from './components/Help';
import { Privacy } from './components/Privacy';
import { Terms } from './components/Terms';
import { DeleteAccountModal } from './components/DeleteAccountModal';

export type ServiceType = 'desert-safari' | 'city-tour' | 'mountain-hiking' | 'cultural-heritage' | 'adventure-sports';

export interface Order {
  id: string;
  serviceType: ServiceType;
  date: string;
  time: string;
  address: string;
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled';
  price: number;
  details?: string;
  numberOfPeople?: number;
  tourDuration?: string;
  pickupLocation?: string;
  specialRequests?: string;
}

export interface User {
  name: string;
  email: string;
  photoURL: string;
}

const defaultOrders: Order[] = [
  {
    id: '1',
    serviceType: 'desert-safari',
    date: '2024-12-15',
    time: '16:00',
    address: 'فندق الريتز كارلتون، الرياض',
    status: 'pending',
    price: 450,
    details: 'جولة صحراوية مع عشاء تقليدي',
    numberOfPeople: 4,
    tourDuration: '6 ساعات',
    pickupLocation: 'فندق الريتز كارلتون',
    specialRequests: 'نريد مصور محترف'
  },
  {
    id: '2',
    serviceType: 'city-tour',
    date: '2024-12-10',
    time: '09:00',
    address: 'برج المملكة، الرياض',
    status: 'completed',
    price: 320,
    details: 'جولة المعالم التاريخية في الرياض',
    numberOfPeople: 2,
    tourDuration: '4 ساعات',
    pickupLocation: 'برج المملكة'
  },
  {
    id: '3',
    serviceType: 'mountain-hiking',
    date: '2024-12-18',
    time: '07:00',
    address: 'جبل السودة، أبها',
    status: 'pending',
    price: 380,
    details: 'رحلة تسلق جبال السودة',
    numberOfPeople: 6,
    tourDuration: '8 ساعات',
    pickupLocation: 'فندق قصر أبها',
    specialRequests: 'نحتاج معدات تسلق'
  },
  {
    id: '4',
    serviceType: 'cultural-heritage',
    date: '2024-12-05',
    time: '10:00',
    address: 'الدرعية التاريخية، الرياض',
    status: 'completed',
    price: 280,
    details: 'جولة تراثية في الدرعية',
    numberOfPeople: 3,
    tourDuration: '5 ساعات',
    pickupLocation: 'الدرعية'
  },
  {
    id: '5',
    serviceType: 'adventure-sports',
    date: '2024-12-20',
    time: '14:00',
    address: 'شاطئ نصف القمر، الخبر',
    status: 'in-progress',
    price: 550,
    details: 'رياضات مائية ومغامرات شاطئية',
    numberOfPeople: 5,
    tourDuration: '7 ساعات',
    pickupLocation: 'شاطئ نصف القمر',
    specialRequests: 'نريد تجربة الغوص'
  },
  {
    id: '6',
    serviceType: 'desert-safari',
    date: '2024-11-28',
    time: '15:30',
    address: 'الثمامة، الرياض',
    status: 'completed',
    price: 500,
    details: 'سفاري صحراوي فاخر مع BBQ',
    numberOfPeople: 8,
    tourDuration: '6 ساعات',
    pickupLocation: 'فندق الفيصلية'
  }
];

const DEMO_EMAIL = 'demo@safaritour.shop';

export default function App() {
  const [showLanding, setShowLanding] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentScreen, setCurrentScreen] = useState<'home' | 'service' | 'order' | 'history' | 'profile' | 'forgot-password' | 'signup' | 'account-info' | 'settings' | 'help' | 'privacy' | 'terms'>('home');
  const [previousScreen, setPreviousScreen] = useState<string>('home');
  const [selectedService, setSelectedService] = useState<ServiceType | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const savedOrders = localStorage.getItem('orders');
    const hasVisitedLanding = localStorage.getItem('hasVisitedLanding');
    
    if (hasVisitedLanding === 'true') {
      setShowLanding(false);
    }
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsLoggedIn(true);
      setShowLanding(false);
    }
    
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    } else {
      setOrders(defaultOrders);
      localStorage.setItem('orders', JSON.stringify(defaultOrders));
    }
  }, []);

  const handleGetStarted = () => {
    setShowLanding(false);
    localStorage.setItem('hasVisitedLanding', 'true');
  };

  const handleBackToLanding = () => {
    setShowLanding(true);
  };

  const handleLogin = (userData: User) => {
    setUser(userData);
    setIsLoggedIn(true);
    localStorage.setItem('user', JSON.stringify(userData));
    
    if (userData.email === DEMO_EMAIL) {
      setOrders(defaultOrders);
      localStorage.setItem('orders', JSON.stringify(defaultOrders));
    }
  };

  const handleSignUp = (userData: User) => {
    setUser(userData);
    setIsLoggedIn(true);
    localStorage.setItem('user', JSON.stringify(userData));
    setOrders([]);
    localStorage.removeItem('orders');
    setCurrentScreen('home');
  };

  const handleUpdateUser = (userData: User) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleServiceSelect = (service: ServiceType) => {
    setSelectedService(service);
    setCurrentScreen('order');
  };

  const handleReorder = (order: Order) => {
    setSelectedService(order.serviceType);
    setCurrentScreen('order');
  };

  const handleOrderSubmit = (orderData: Omit<Order, 'id' | 'status'>) => {
    const newOrder: Order = {
      ...orderData,
      id: Date.now().toString(),
      status: 'pending'
    };
    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    localStorage.setItem('orders', JSON.stringify(updatedOrders));
    setCurrentScreen('home');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentScreen('home');
    setUser(null);
    localStorage.removeItem('user');
  };

  const handleDeleteAccount = () => {
    setShowDeleteModal(true);
  };

  const confirmDeleteAccount = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('orders');
    setIsLoggedIn(false);
    setCurrentScreen('home');
    setUser(null);
    setOrders([]);
    setShowDeleteModal(false);
  };

  // عرض الموقع التعريفي
  if (showLanding) {
    return <LandingPage onGetStarted={handleGetStarted} />;
  }

  // عرض صفحة تسجيل الدخول
  if (!isLoggedIn) {
    if (currentScreen === 'forgot-password') {
      return <ForgotPassword onBack={() => setCurrentScreen('home')} />;
    }
    
    if (currentScreen === 'signup') {
      return (
        <SignUp 
          onSignUp={handleSignUp} 
          onBack={() => setCurrentScreen('home')}
          onPrivacy={() => {
            setPreviousScreen('signup');
            setCurrentScreen('privacy');
          }}
          onTerms={() => {
            setPreviousScreen('signup');
            setCurrentScreen('terms');
          }}
        />
      );
    }
    
    if (currentScreen === 'privacy') {
      return <Privacy onBack={() => setCurrentScreen(previousScreen as any)} />;
    }
    
    if (currentScreen === 'terms') {
      return <Terms onBack={() => setCurrentScreen(previousScreen as any)} />;
    }
    
    return (
      <LoginScreen 
        onLogin={handleLogin}
        onForgotPassword={() => setCurrentScreen('forgot-password')}
        onSignUp={() => setCurrentScreen('signup')}
        onBackToLanding={handleBackToLanding}
        onPrivacy={() => {
          setPreviousScreen('home');
          setCurrentScreen('privacy');
        }}
        onTerms={() => {
          setPreviousScreen('home');
          setCurrentScreen('terms');
        }}
      />
    );
  }

  // التطبيق الرئيسي
  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {user && (
              <img 
                src={user.photoURL} 
                alt={user.name}
                className="w-8 h-8 rounded-full"
              />
            )}
            <span>{user?.name}</span>
          </div>
          <div className="flex gap-4">
            {currentScreen !== 'home' && (
              <button
                onClick={() => setCurrentScreen('home')}
                className="text-green-700"
              >
                الرئيسية
              </button>
            )}
          </div>
        </div>
      </nav>

      <div className="max-w-md mx-auto">
        {currentScreen === 'home' && (
          <HomeScreen 
            onSelectService={() => setCurrentScreen('service')}
            onViewHistory={() => setCurrentScreen('history')}
            onViewProfile={() => setCurrentScreen('profile')}
            orders={orders}
          />
        )}
        
        {currentScreen === 'service' && (
          <ServiceSelection onSelectService={handleServiceSelect} />
        )}
        
        {currentScreen === 'order' && selectedService && (
          <OrderForm 
            serviceType={selectedService}
            onSubmit={handleOrderSubmit}
            onCancel={() => setCurrentScreen('home')}
          />
        )}
        
        {currentScreen === 'history' && (
          <OrderHistory orders={orders} onReorder={handleReorder} />
        )}
        
        {currentScreen === 'profile' && user && (
          <Profile 
            user={user} 
            onLogout={handleLogout}
            onDeleteAccount={handleDeleteAccount}
            onAccountInfo={() => setCurrentScreen('account-info')}
            onSettings={() => setCurrentScreen('settings')}
            onHelp={() => setCurrentScreen('help')}
            onPrivacy={() => setCurrentScreen('privacy')}
            onTerms={() => setCurrentScreen('terms')}
          />
        )}
        
        {currentScreen === 'account-info' && user && (
          <AccountInfo user={user} onBack={() => setCurrentScreen('profile')} onUpdateUser={handleUpdateUser} />
        )}
        
        {currentScreen === 'settings' && (
          <Settings onBack={() => setCurrentScreen('profile')} onLogout={handleLogout} />
        )}
        
        {currentScreen === 'help' && (
          <Help onBack={() => setCurrentScreen('profile')} />
        )}
        
        {currentScreen === 'privacy' && (
          <Privacy onBack={() => setCurrentScreen('profile')} />
        )}
        
        {currentScreen === 'terms' && (
          <Terms onBack={() => setCurrentScreen('profile')} />
        )}
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 max-w-md mx-auto">
        <div className="flex justify-around py-3">
          <button
            onClick={() => setCurrentScreen('home')}
            className="relative group"
          >
            <div className={`flex flex-col items-center gap-1 transition-all duration-300 ${
              currentScreen === 'home' 
                ? 'transform -translate-y-2' 
                : ''
            }`}>
              <div className={`rounded-2xl p-3 transition-all duration-300 ${
                currentScreen === 'home'
                  ? 'bg-gradient-to-br from-green-500 to-teal-600 shadow-lg scale-110'
                  : 'bg-gray-100 group-hover:bg-gray-200'
              }`}>
                <span className={`text-xl transition-all ${
                  currentScreen === 'home' ? 'filter drop-shadow-sm' : ''
                }`}>
                  {currentScreen === 'home' ? '🏠' : '🏘️'}
                </span>
              </div>
              <span className={`text-xs transition-all duration-300 ${
                currentScreen === 'home'
                  ? 'text-green-600 font-medium'
                  : 'text-gray-600'
              }`}>
                الرئيسية
              </span>
              {currentScreen === 'home' && (
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-green-600 rounded-full"></div>
              )}
            </div>
          </button>

          <button
            onClick={() => setCurrentScreen('service')}
            className="relative group"
          >
            <div className={`flex flex-col items-center gap-1 transition-all duration-300 ${
              currentScreen === 'service' || currentScreen === 'order' 
                ? 'transform -translate-y-2' 
                : ''
            }`}>
              <div className={`rounded-2xl p-3 transition-all duration-300 ${
                currentScreen === 'service' || currentScreen === 'order'
                  ? 'bg-gradient-to-br from-orange-500 to-red-600 shadow-lg scale-110'
                  : 'bg-gray-100 group-hover:bg-gray-200'
              }`}>
                <span className={`text-xl transition-all ${
                  currentScreen === 'service' || currentScreen === 'order' ? 'filter drop-shadow-sm' : ''
                }`}>
                  {currentScreen === 'service' || currentScreen === 'order' ? '🏜️' : '🗺️'}
                </span>
              </div>
              <span className={`text-xs transition-all duration-300 ${
                currentScreen === 'service' || currentScreen === 'order'
                  ? 'text-orange-600 font-medium'
                  : 'text-gray-600'
              }`}>
                حجز جولة
              </span>
              {(currentScreen === 'service' || currentScreen === 'order') && (
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-orange-600 rounded-full"></div>
              )}
            </div>
          </button>

          <button
            onClick={() => setCurrentScreen('history')}
            className="relative group"
          >
            <div className={`flex flex-col items-center gap-1 transition-all duration-300 ${
              currentScreen === 'history' 
                ? 'transform -translate-y-2' 
                : ''
            }`}>
              <div className={`rounded-2xl p-3 transition-all duration-300 ${
                currentScreen === 'history'
                  ? 'bg-gradient-to-br from-blue-500 to-cyan-600 shadow-lg scale-110'
                  : 'bg-gray-100 group-hover:bg-gray-200'
              }`}>
                <span className={`text-xl transition-all ${
                  currentScreen === 'history' ? 'filter drop-shadow-sm' : ''
                }`}>
                  {currentScreen === 'history' ? '📋' : '📄'}
                </span>
              </div>
              <span className={`text-xs transition-all duration-300 ${
                currentScreen === 'history'
                  ? 'text-blue-600 font-medium'
                  : 'text-gray-600'
              }`}>
                حجوزاتي
              </span>
              {currentScreen === 'history' && (
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-blue-600 rounded-full"></div>
              )}
            </div>
          </button>

          <button
            onClick={() => setCurrentScreen('profile')}
            className="relative group"
          >
            <div className={`flex flex-col items-center gap-1 transition-all duration-300 ${
              currentScreen === 'profile' 
                ? 'transform -translate-y-2' 
                : ''
            }`}>
              <div className={`rounded-2xl p-3 transition-all duration-300 ${
                currentScreen === 'profile'
                  ? 'bg-gradient-to-br from-purple-500 to-pink-600 shadow-lg scale-110'
                  : 'bg-gray-100 group-hover:bg-gray-200'
              }`}>
                <span className={`text-xl transition-all ${
                  currentScreen === 'profile' ? 'filter drop-shadow-sm' : ''
                }`}>
                  {currentScreen === 'profile' ? '👤' : '👥'}
                </span>
              </div>
              <span className={`text-xs transition-all duration-300 ${
                currentScreen === 'profile'
                  ? 'text-purple-600 font-medium'
                  : 'text-gray-600'
              }`}>
                حسابي
              </span>
              {currentScreen === 'profile' && (
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-purple-600 rounded-full"></div>
              )}
            </div>
          </button>
        </div>
      </div>

      <DeleteAccountModal
        isOpen={showDeleteModal}
        onCancel={() => setShowDeleteModal(false)}
        onConfirm={confirmDeleteAccount}
      />
    </div>
  );
}
