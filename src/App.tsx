import { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { signInWithGoogle, logout, db } from './lib/firebase';
import { cn, formatCurrency } from './lib/utils';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { 
  CreditCard, 
  TrendingUp, 
  Wallet, 
  History, 
  Plus, 
  Search, 
  LayoutDashboard, 
  LogOut, 
  Menu, 
  X,
  ShieldCheck,
  ChevronRight,
  ArrowUpRight,
  ArrowDownLeft,
  Gift,
  CheckCircle2,
  Clock,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
type View = 'home' | 'dashboard' | 'sell' | 'buy' | 'history' | 'admin' | 'withdraw';

const BRANDS = [
  { id: 'itunes', name: 'iTunes', icon: '🎵', buyRate: 450, sellRate: 400 },
  { id: 'amazon', name: 'Amazon', icon: '📦', buyRate: 480, sellRate: 430 },
  { id: 'steam', name: 'Steam', icon: '🎮', buyRate: 500, sellRate: 440 },
  { id: 'google', name: 'Google Play', icon: '📱', buyRate: 460, sellRate: 410 },
  { id: 'razer', name: 'Razer Gold', icon: '🐍', buyRate: 520, sellRate: 460 },
];

// --- Components ---

function Navbar({ currentView, setView }: { currentView: View, setView: (v: View) => void }) {
  const { user, profile } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/5 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('home')}>
            <div className="w-10 h-10 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <CreditCard className="text-white w-6 h-6" />
            </div>
            <span className="font-bold text-xl tracking-tight text-white uppercase">CardPay</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {user ? (
              <>
                <button onClick={() => setView('dashboard')} className={cn("text-sm font-medium transition-colors", currentView === 'dashboard' ? "text-white underline decoration-2 decoration-indigo-500 underline-offset-4" : "text-slate-400 hover:text-white")}>Dashboard</button>
                <button onClick={() => setView('buy')} className={cn("text-sm font-medium transition-colors", currentView === 'buy' ? "text-white underline decoration-2 decoration-indigo-500 underline-offset-4" : "text-slate-400 hover:text-white")}>Marketplace</button>
                <button onClick={() => setView('sell')} className={cn("text-sm font-medium transition-colors", currentView === 'sell' ? "text-white underline decoration-2 decoration-indigo-500 underline-offset-4" : "text-slate-400 hover:text-white")}>Sell Card</button>
                <div className="flex items-center gap-4 pl-4 border-l border-white/10">
                  <div className="text-right">
                    <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Balance</p>
                    <p className="text-sm font-mono font-bold text-emerald-400">{formatCurrency(profile?.balance || 0)}</p>
                  </div>
                  <button onClick={logout} className="p-2 hover:bg-white/10 rounded-xl transition-colors text-slate-400 hover:text-white">
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              </>
            ) : (
              <button 
                onClick={signInWithGoogle}
                className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-indigo-500 transition-all active:scale-95 shadow-lg shadow-indigo-600/20"
              >
                Sign In
              </button>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-white border-t border-gray-100 px-4 py-6"
          >
            {user ? (
              <div className="flex flex-col gap-4">
                <button onClick={() => { setView('dashboard'); setIsOpen(false); }} className="text-left py-2 font-medium">Dashboard</button>
                <button onClick={() => { setView('buy'); setIsOpen(false); }} className="text-left py-2 font-medium">Buy Cards</button>
                <button onClick={() => { setView('sell'); setIsOpen(false); }} className="text-left py-2 font-medium">Sell Cards</button>
                <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
                   <div>
                    <p className="text-xs text-gray-500">Wallet</p>
                    <p className="font-bold">{formatCurrency(profile?.balance || 0)}</p>
                  </div>
                  <button onClick={logout} className="text-red-500 font-medium">Logout</button>
                </div>
              </div>
            ) : (
              <button onClick={signInWithGoogle} className="w-full bg-black text-white py-3 rounded-xl font-medium">Sign In with Google</button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function LandingPage({ onGetStarted }: { onGetStarted: () => void }) {
  return (
    <div className="pt-32 pb-12 px-4 max-w-7xl mx-auto relative z-10">
      <div className="text-center mb-16">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           className="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded-full text-xs font-bold mb-8"
        >
          <ShieldCheck className="w-4 h-4" />
          The most secure gift card platform
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-6xl md:text-8xl font-black tracking-tight mb-8 leading-[1.05]"
        >
          Transform Your Cards <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-400 animate-pulse">Into Instant Cash.</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-medium leading-relaxed"
        >
          Securely trade excess gift card balances for liquid assets. 
          Our high-frequency verification system ensures payouts in minutes.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row justify-center gap-5"
        >
          <button 
            onClick={onGetStarted}
            className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-10 py-5 rounded-2xl font-bold hover:shadow-2xl hover:shadow-indigo-600/30 transition-all flex items-center justify-center gap-2 group"
          >
            Start Trading Now
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="bg-white/5 backdrop-blur-md border border-white/10 text-white px-10 py-5 rounded-2xl font-bold hover:bg-white/10 transition-all">
            Market Rates
          </button>
        </motion.div>
      </div>

      {/* Feature Grid */}
      <div className="grid md:grid-cols-3 gap-6 mb-24">
        {[
          { title: 'Market-Leading Rates', desc: 'Our algorithms scan the global market to provide you with the most competitive exchange values available.', icon: <TrendingUp className="text-emerald-400" /> },
          { title: 'Sub-15m Verification', desc: 'Enterprise-grade verification protocols ensure your cards are processed and paid out with surgical precision.', icon: <Clock className="text-indigo-400" /> },
          { title: 'Military-Grade Security', desc: 'All data and transaction payloads are secured with end-to-end encryption and audit trails.', icon: <ShieldCheck className="text-purple-400" /> },
        ].map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + (i * 0.1) }}
            className="p-10 backdrop-blur-xl bg-white/5 border border-white/10 rounded-[2rem] shadow-2xl group hover:border-white/20 transition-all"
          >
            <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mb-8 border border-white/5 group-hover:scale-110 transition-transform">
              {f.icon}
            </div>
            <h3 className="text-xl font-bold mb-4">{f.title}</h3>
            <p className="text-slate-400 font-medium leading-relaxed">{f.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* Social Proof Section */}
      <div className="bg-black text-white p-12 rounded-[2.5rem] relative overflow-hidden">
        <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to turn your card to cash?</h2>
            <p className="text-gray-400 text-lg mb-8">Join thousands of others who trust CardPay for their daily gift card needs.</p>
            <button 
              onClick={onGetStarted}
              className="bg-white text-black px-8 py-4 rounded-2xl font-bold hover:bg-gray-100 transition-all"
            >
              Start Selling
            </button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {BRANDS.slice(0, 4).map(b => (
              <div key={b.id} className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/10">
                <div className="text-3xl mb-2">{b.icon}</div>
                <div className="font-bold">{b.name}</div>
                <div className="text-xs text-gray-400 font-medium">Rate: {b.sellRate}/$</div>
              </div>
            ))}
          </div>
        </div>
        {/* Abstract Background Element */}
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-gray-600 rounded-full blur-[120px] opacity-20"></div>
      </div>
    </div>
  );
}

function Dashboard({ setView }: { setView: (v: View) => void }) {
  const { profile } = useAuth();
  
  return (
    <div className="pt-32 pb-12 px-4 max-w-5xl mx-auto relative z-10">
      <div className="flex flex-col md:flex-row gap-6 mb-12">
        <div className="flex-1 backdrop-blur-2xl bg-indigo-600/10 border border-white/20 p-10 rounded-[3rem] shadow-2xl relative overflow-hidden group">
          <div className="relative z-10">
            <div className="flex items-center gap-2 text-slate-400 mb-2">
              <Wallet className="w-4 h-4" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em]">Liquid Balance</span>
            </div>
            <h2 className="text-5xl font-black mb-8 text-white tracking-tight">{formatCurrency(profile?.balance || 0)}</h2>
            <div className="flex gap-4">
              <button 
                onClick={() => setView('withdraw')}
                className="flex-1 bg-white text-[#0f172a] py-4 rounded-2xl font-black text-sm hover:bg-slate-100 transition-colors shadow-lg active:scale-95"
              >
                WITHDRAW
              </button>
              <button 
                className="flex-1 bg-white/10 backdrop-blur-md text-white py-4 border border-white/10 rounded-2xl font-black text-sm hover:bg-white/20 transition-colors"
              >
                DEPOSIT
              </button>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/20 rounded-full -translate-y-24 translate-x-24 blur-[80px] group-hover:scale-125 transition-transform duration-700"></div>
        </div>
        
        <div className="w-full md:w-80 backdrop-blur-xl bg-white/5 border border-white/10 p-10 rounded-[3rem] shadow-2xl flex flex-col justify-center">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold text-slate-200">Insights</h3>
            <div className="p-3 bg-emerald-500/10 rounded-xl">
              <TrendingUp className="w-5 h-5 text-emerald-400" />
            </div>
          </div>
          <div className="space-y-6">
            <div>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1">Active Requests</p>
              <p className="text-3xl font-black text-white">02</p>
            </div>
             <div>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1">Total Volume</p>
              <p className="text-3xl font-black text-white">14.5k<span className="text-sm text-slate-500 ml-1 font-bold">NGN</span></p>
            </div>
          </div>
        </div>
      </div>

      <div className="backdrop-blur-2xl bg-white/5 border border-white/10 rounded-[3rem] overflow-hidden shadow-2xl">
        <div className="p-8 border-b border-white/5 flex items-center justify-between">
          <h3 className="font-bold text-lg">Trade Ledger</h3>
          <button className="text-xs text-indigo-400 font-bold uppercase tracking-widest hover:text-indigo-300 transition-colors">Full History</button>
        </div>
        <div className="divide-y divide-white/5">
          {[
            { id: 1, type: 'Sell', brand: 'Amazon Card', amount: 45000, status: 'Completed', date: '2 hours ago' },
            { id: 2, type: 'Withdrawal', brand: 'Primary Bank', amount: -20000, status: 'Processing', date: '5 hours ago' },
            { id: 3, type: 'Buy', brand: 'iTunes Card', amount: -15000, status: 'Completed', date: 'Yesterday' },
          ].map(t => (
            <div key={t.id} className="p-8 flex items-center justify-between hover:bg-white/5 transition-colors group">
              <div className="flex items-center gap-5">
                <div className={cn(
                  "w-14 h-14 rounded-2xl flex items-center justify-center border transition-all",
                  t.amount > 0 
                    ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400 group-hover:bg-emerald-500/20" 
                    : "bg-white/5 border-white/10 text-slate-400 group-hover:bg-white/10"
                )}>
                  {t.amount > 0 ? <ArrowDownLeft className="w-7 h-7" /> : <ArrowUpRight className="w-7 h-7" />}
                </div>
                <div>
                  <p className="font-bold text-lg text-white">{t.brand}</p>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-wide">
                    {t.type} • {t.date}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className={cn("text-xl font-mono font-bold", t.amount > 0 ? "text-emerald-400" : "text-white")}>
                  {t.amount > 0 ? "+" : ""}{formatCurrency(t.amount)}
                </p>
                <div className="flex items-center justify-end gap-2 mt-1">
                  <div className={cn("w-1.5 h-1.5 rounded-full", t.status === 'Completed' ? "bg-emerald-500" : "bg-amber-500 animate-pulse")} />
                  <span className={cn("text-[10px] font-black uppercase tracking-[0.2em]", t.status === 'Completed' ? "text-emerald-400" : "text-amber-400")}>
                    {t.status}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SellForm({ onComplete }: { onComplete: () => void }) {
  const [step, setStep] = useState(1);
  const [selectedBrand, setSelectedBrand] = useState<typeof BRANDS[0] | null>(null);
  const [amount, setAmount] = useState('');
  const [cardCode, setCardCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { user } = useAuth();
  
  const handleCalculate = () => {
    if (selectedBrand && amount) setStep(2);
  };

  const handleSubmit = async () => {
    if (!user || !selectedBrand || !amount || !cardCode) return;
    
    setIsLoading(true);
    try {
      await addDoc(collection(db, 'listings'), {
        brandId: selectedBrand.id,
        brandName: selectedBrand.name,
        faceValue: Number(amount),
        sellerId: user.uid,
        cardCode,
        status: 'pending',
        type: 'sell_request',
        createdAt: serverTimestamp(),
      });
      alert("Trade request transmitted successfully. Verification sequence initiated.");
      onComplete();
    } catch (error) {
      console.error("Transmission error:", error);
      alert("Secure transmission failed. Please verify network connectivity.");
    } finally {
      setIsLoading(false);
    }
  };

  const estimatedPay = selectedBrand ? (Number(amount) * selectedBrand.sellRate) : 0;

  return (
    <div className="pt-32 pb-12 px-4 max-w-2xl mx-auto relative z-10">
      <motion.div 
        layout
        className="backdrop-blur-2xl bg-white/10 border border-white/20 p-10 rounded-[3rem] shadow-2xl"
      >
        <div className="flex items-center gap-6 mb-10">
          <div className="w-14 h-14 bg-gradient-to-tr from-indigo-500 to-purple-600 rounded-[1.25rem] flex items-center justify-center text-white font-black text-2xl shadow-xl shadow-indigo-500/20">
            {step}
          </div>
          <div>
            <h2 className="text-3xl font-black tracking-tight">Sell Gift Card</h2>
            <p className="text-slate-400 font-medium text-sm">{step === 1 ? 'Configure your trade payload' : 'Transmit secure card data'}</p>
          </div>
        </div>

        {step === 1 ? (
          <div className="space-y-8">
            <div>
              <label className="block text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 mb-4 ml-1">Card Provider</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {BRANDS.map(b => (
                  <button
                    key={b.id}
                    onClick={() => setSelectedBrand(b)}
                    className={cn(
                      "p-5 rounded-2xl border transition-all text-left group",
                      selectedBrand?.id === b.id 
                        ? "bg-indigo-600 border-indigo-500/50 text-white shadow-xl shadow-indigo-600/20" 
                        : "bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/10 text-slate-300"
                    )}
                  >
                    <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">{b.icon}</div>
                    <div className="font-bold text-sm mb-1">{b.name}</div>
                    <div className={cn("text-[10px] font-black uppercase tracking-widest", selectedBrand?.id === b.id ? "text-indigo-200" : "text-slate-500")}>{b.sellRate}/$</div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 mb-4 ml-1">Asset Value ($)</label>
              <div className="relative">
                <input 
                  type="number"
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 pl-12 text-2xl font-mono font-bold focus:ring-2 focus:ring-indigo-500/50 outline-none transition-all placeholder:text-slate-700"
                />
                <span className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500 font-mono text-xl">$</span>
              </div>
            </div>

            {selectedBrand && amount && (
              <div className="p-8 bg-indigo-500/10 rounded-[2rem] border border-indigo-500/20 relative overflow-hidden group">
                <div className="relative z-10">
                  <p className="text-indigo-400 text-[10px] font-black uppercase tracking-[0.2em] mb-2">Estimated Yield</p>
                  <p className="text-4xl font-mono font-black text-white">{formatCurrency(estimatedPay)}</p>
                  <p className="text-indigo-500/60 text-[10px] mt-2 font-bold italic">Verification Fee: 0% • Market Rate: {selectedBrand.sellRate}/$</p>
                </div>
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl group-hover:scale-150 transition-transform"></div>
              </div>
            )}

            <button 
              disabled={!selectedBrand || !amount}
              onClick={handleCalculate}
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-5 rounded-[1.5rem] font-black text-lg disabled:opacity-30 disabled:cursor-not-allowed hover:shadow-2xl hover:shadow-indigo-600/30 transition-all active:scale-[0.98]"
            >
              GENERATE PAYOUT PREVIEW
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            <div>
              <label className="block text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 mb-4 ml-1">Transmission Mode</label>
              <div className="flex gap-4">
                <button className="flex-1 py-4 bg-indigo-600 text-white rounded-2xl text-xs font-black uppercase tracking-widest">Physical Card</button>
                <button className="flex-1 py-4 bg-white/5 text-slate-500 border border-white/5 rounded-2xl text-xs font-black uppercase tracking-widest hover:border-white/20 transition-colors">Digital E-Code</button>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 mb-4 ml-1">Secret Key / Payload</label>
              <textarea 
                placeholder="Enter encrypted card code..."
                value={cardCode}
                onChange={(e) => setCardCode(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-2xl p-6 font-mono text-sm min-h-[140px] focus:ring-2 focus:ring-indigo-500/50 outline-none transition-all placeholder:text-slate-700"
              />
            </div>

            <div className="border-2 border-dashed border-white/5 rounded-[2rem] p-12 text-center group hover:border-indigo-500/50 transition-all cursor-pointer bg-white/[0.02]">
              <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-white/10 transition-colors border border-white/5">
                <Plus className="w-8 h-8 text-slate-500 group-hover:text-white transition-colors" />
              </div>
              <p className="text-sm font-bold text-slate-300">ATTACH IMAGE METADATA</p>
              <p className="text-[10px] text-slate-600 mt-2 font-bold uppercase tracking-widest">Supports high-res PNG/JPG scans</p>
            </div>

            <div className="flex gap-4">
              <button disabled={isLoading} onClick={() => setStep(1)} className="flex-1 py-5 bg-white/5 text-white border border-white/10 rounded-2xl font-bold hover:bg-white/10 transition-all uppercase tracking-widest text-xs">Correction</button>
              <button 
                onClick={handleSubmit}
                disabled={isLoading || !cardCode}
                className="flex-[2] py-5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl font-black text-lg hover:shadow-2xl hover:shadow-indigo-600/30 transition-all disabled:opacity-50"
              >
                {isLoading ? "TRANSMITTING..." : "COMMIT LISTING"}
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}

function WithdrawForm({ onComplete }: { onComplete: () => void }) {
  const { profile, user } = useAuth();
  const [step, setStep] = useState(1);
  const [amount, setAmount] = useState('');
  const [bankInfo, setBankInfo] = useState({ accountName: '', accountNumber: '', bankName: '' });
  const [isLoading, setIsLoading] = useState(false);

  const handleNext = () => {
    if (step === 1 && Number(amount) > (profile?.balance || 0)) {
      alert("Insufficient funds for this transaction.");
      return;
    }
    setStep(step + 1);
  };

  const handleWithdraw = async () => {
    if (!user || !amount) return;
    setIsLoading(true);
    try {
      await addDoc(collection(db, 'transactions'), {
        userId: user.uid,
        amount: -Number(amount),
        type: 'withdrawal',
        description: `Withdrawal to ${bankInfo.bankName} (${bankInfo.accountNumber})`,
        status: 'pending',
        bankDetails: bankInfo,
        createdAt: serverTimestamp(),
      });
      alert("Withdrawal request transmitted. Settlement process initiated.");
      onComplete();
    } catch (error) {
      console.error("Withdrawal error:", error);
      alert("Transaction failed. Secure gateway handshake error.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="pt-32 pb-12 px-4 max-w-2xl mx-auto relative z-10">
      <motion.div layout className="backdrop-blur-2xl bg-white/10 border border-white/20 p-10 rounded-[3rem] shadow-2xl">
        <div className="flex items-center gap-6 mb-10">
          <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-indigo-600 rounded-[1.25rem] flex items-center justify-center text-white font-black text-2xl shadow-lg">
            {step}
          </div>
          <div>
            <h2 className="text-3xl font-black tracking-tight uppercase">Withdraw Funds</h2>
            <p className="text-slate-400 font-medium text-sm">Secure liquidity exit protocol</p>
          </div>
        </div>

        {step === 1 && (
          <div className="space-y-8">
            <div className="p-8 bg-white/5 border border-white/10 rounded-[2rem]">
              <p className="text-[10px] text-slate-500 font-black uppercase tracking-[0.2em] mb-2 text-center">Available Liquidity</p>
              <p className="text-4xl font-black text-white text-center tracking-tighter">{formatCurrency(profile?.balance || 0)}</p>
            </div>
            <div>
              <label className="block text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 mb-4 ml-1">Withdrawal Amount (NGN)</label>
              <input 
                type="number"
                placeholder="MIN: 1,000"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 text-2xl font-mono font-bold focus:ring-2 focus:ring-indigo-500/50 outline-none transition-all placeholder:text-slate-800"
              />
            </div>
            <button 
              disabled={!amount || Number(amount) < 1000}
              onClick={handleNext}
              className="w-full bg-white text-black py-5 rounded-[1.5rem] font-black hover:bg-slate-100 transition-all disabled:opacity-30"
            >
              LOCATE SETTLEMENT BANK
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
             <div>
              <label className="block text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2 ml-1">Target Account Number</label>
              <input 
                type="text"
                placeholder="10 Digits"
                value={bankInfo.accountNumber}
                onChange={(e) => setBankInfo({...bankInfo, accountNumber: e.target.value})}
                className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 font-mono text-xl focus:ring-2 focus:ring-indigo-500/50 outline-none transition-all"
              />
            </div>
            <div>
              <label className="block text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2 ml-1">Settlement Bank</label>
              <input 
                type="text"
                placeholder="e.g. Zenit Bank"
                value={bankInfo.bankName}
                onChange={(e) => setBankInfo({...bankInfo, bankName: e.target.value})}
                className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 font-bold focus:ring-2 focus:ring-indigo-500/50 outline-none transition-all"
              />
            </div>
            <div>
              <label className="block text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2 ml-1">Account Holder Name</label>
              <input 
                type="text"
                placeholder="Verified Legal Name"
                value={bankInfo.accountName}
                onChange={(e) => setBankInfo({...bankInfo, accountName: e.target.value})}
                className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 font-bold focus:ring-2 focus:ring-indigo-500/50 outline-none transition-all"
              />
            </div>
            <div className="flex gap-4">
              <button onClick={() => setStep(1)} className="flex-1 py-5 bg-white/5 border border-white/10 rounded-2xl font-bold uppercase tracking-widest text-xs">BACK</button>
              <button 
                disabled={!bankInfo.accountName || !bankInfo.accountNumber || !bankInfo.bankName}
                onClick={handleNext} 
                className="flex-[2] py-5 bg-indigo-600 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-indigo-500 transition-colors"
              >
                REVIEW TRANSACTION
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-8">
            <div className="p-8 bg-indigo-600/10 border border-indigo-500/30 rounded-[2rem]">
              <h3 className="text-center font-black uppercase tracking-widest text-indigo-400 mb-6 text-xs">Confirmation Summary</h3>
              <div className="space-y-4">
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-slate-500 text-[10px] font-black uppercase">Net Transfer</span>
                  <span className="text-white font-mono font-bold text-xl">{formatCurrency(Number(amount))}</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-slate-500 text-[10px] font-black uppercase">Destination</span>
                  <span className="text-white font-bold">{bankInfo.bankName}</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-slate-500 text-[10px] font-black uppercase">Account #</span>
                  <span className="text-white font-mono font-bold">{bankInfo.accountNumber}</span>
                </div>
              </div>
            </div>
            <button 
              disabled={isLoading}
              onClick={handleWithdraw}
              className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white py-5 rounded-[1.5rem] font-black text-xl hover:shadow-2xl hover:shadow-emerald-500/20 transition-all"
            >
              {isLoading ? "AUTHORIZING..." : "EXECUTE WITHDRAWAL"}
            </button>
            <button onClick={() => setStep(2)} className="w-full text-slate-500 font-bold uppercase tracking-widest text-[10px] hover:text-white transition-colors">MODIFY DETAILS</button>
          </div>
        )}
      </motion.div>
    </div>
  );
}

function MarketPlace() {
  return (
    <div className="pt-32 pb-12 px-4 max-w-7xl mx-auto relative z-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-16">
        <div>
          <h2 className="text-4xl font-black mb-3 text-white tracking-tight">Market Repository</h2>
          <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-xs">SECURED ASSET INVENTORY</p>
        </div>
        <div className="relative w-full md:w-[420px]">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Search provider database..." 
            className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-14 pr-6 text-white focus:ring-2 focus:ring-indigo-500/50 transition-all outline-none shadow-2xl placeholder:text-slate-700 font-medium"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {BRANDS.map(b => (
          <motion.div
            key={b.id}
            whileHover={{ y: -8, scale: 1.02 }}
            className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-[2.5rem] p-8 shadow-2xl hover:border-white/20 transition-all group overflow-hidden relative"
          >
            <div className="flex justify-between items-start mb-10 relative z-10">
              <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-4xl group-hover:bg-white/10 transition-colors border border-white/5 shadow-inner">
                {b.icon}
              </div>
              <div className="px-4 py-1.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full text-[10px] font-black uppercase tracking-widest">
                Optimal Value
              </div>
            </div>
            <div className="relative z-10">
              <h3 className="text-2xl font-black mb-1 text-white tracking-tight">{b.name} Card</h3>
              <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-10">Inventory: $10 - $500</p>
              
              <div className="flex items-center justify-between pt-8 border-t border-white/5">
                <div>
                  <p className="text-[10px] text-slate-500 font-black uppercase tracking-[0.2em] mb-1">Standard Rate</p>
                  <p className="font-mono font-black text-2xl text-emerald-400">{b.buyRate}/$</p>
                </div>
                <button className="bg-indigo-600 text-white p-4 rounded-2xl hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-600/20 active:scale-90">
                  <Plus className="w-6 h-6" />
                </button>
              </div>
            </div>
            {/* Soft decorative blob */}
            <div className="absolute -bottom-16 -right-16 w-32 h-32 bg-indigo-500/5 rounded-full blur-[40px] group-hover:scale-150 transition-transform"></div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// --- Main App ---

function CardPay() {
  const [view, setView] = useState<View>('home');
  const { user, profile, loading } = useAuth();

  if (loading) return (
    <div className="h-screen w-screen flex items-center justify-center bg-[#0f172a]">
      <div className="flex flex-col items-center gap-6 relative">
        <div className="absolute inset-0 w-32 h-32 bg-indigo-500/20 blur-[60px] rounded-full animate-pulse"></div>
        <div className="w-16 h-16 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin relative z-10"></div>
        <p className="font-black text-indigo-400 uppercase tracking-[0.5em] text-xs animate-pulse relative z-10">CARDPAY</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0f172a] text-white font-sans selection:bg-indigo-500 selection:text-white relative overflow-hidden">
      {/* Mesh Background blobs */}
      <div className="fixed top-[-10%] left-[-5%] w-[800px] h-[800px] bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="fixed bottom-[-10%] right-[-5%] w-[800px] h-[800px] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="fixed top-[20%] right-[10%] w-[400px] h-[400px] bg-teal-500/5 rounded-full blur-[120px] pointer-events-none"></div>

      <Navbar currentView={view} setView={setView} />
      
      <main className="relative z-10">
        {view === 'home' && <LandingPage onGetStarted={() => setView(user ? 'dashboard' : 'sell')} />}
        {view === 'dashboard' && (user ? <Dashboard setView={setView} /> : setView('home'))}
        {view === 'sell' && (user ? <SellForm onComplete={() => setView('dashboard')} /> : setView('home'))}
        {view === 'buy' && (user ? <MarketPlace /> : setView('home'))}
        {view === 'withdraw' && (user ? <WithdrawForm onComplete={() => setView('dashboard')} /> : setView('home'))}
      </main>

      <footer className="relative z-10 bg-black/40 border-t border-white/5 pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20 text-white">
                <CreditCard className="w-7 h-7" />
              </div>
              <span className="font-black text-2xl tracking-tighter uppercase">CardPay</span>
            </div>
            <p className="text-slate-400 max-w-sm leading-relaxed font-medium">
              Enterprise-grade liquidity platform for verified gift card assets. Direct payouts, sub-15m verification, and maximum yield.
            </p>
          </div>
          <div>
            <h4 className="font-black text-slate-200 uppercase tracking-widest text-xs mb-8">Directory</h4>
            <ul className="space-y-4 text-slate-500 text-sm font-bold uppercase tracking-wider">
              <li><button onClick={() => setView('home')} className="hover:text-indigo-400 transition-colors">Home</button></li>
              <li><button onClick={() => setView('buy')} className="hover:text-indigo-400 transition-colors">Marketplace</button></li>
              <li><button onClick={() => setView('sell')} className="hover:text-indigo-400 transition-colors">Asset Exchange</button></li>
              <li><button className="hover:text-indigo-400 transition-colors">Exchange Rates</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-black text-slate-200 uppercase tracking-widest text-xs mb-8">Legal & OPS</h4>
            <ul className="space-y-4 text-slate-500 text-sm font-bold uppercase tracking-wider">
              <li><button className="hover:text-indigo-400 transition-colors">Service Terms</button></li>
              <li><button className="hover:text-indigo-400 transition-colors">Privacy Protocol</button></li>
              <li><button className="hover:text-indigo-400 transition-colors">Help Center</button></li>
              <li><button className="hover:text-indigo-400 transition-colors">System Status</button></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] text-slate-600 font-black uppercase tracking-[0.3em]">© 2026 CARDPAY TECHNOLOGIES • ALL SYSTEMS OPERATIONAL</p>
          <div className="flex gap-8">
             <div className="w-6 h-6 bg-white/5 rounded-lg border border-white/5"></div>
             <div className="w-6 h-6 bg-white/5 rounded-lg border border-white/5"></div>
             <div className="w-6 h-6 bg-white/5 rounded-lg border border-white/5"></div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <CardPay />
    </AuthProvider>
  );
}
