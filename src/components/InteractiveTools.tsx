'use client';

import { useState } from 'react';
import { 
  Calculator, Search, ClipboardList, CheckCircle2, 
  AlertTriangle, ArrowRight, MessageCircle, Wrench, ShieldAlert,
  Laptop, Monitor, Activity
} from 'lucide-react';

type DeviceType = 'Laptop' | 'MacBook' | 'Desktop' | 'Gaming PC';
type BrandType = 'Apple' | 'Dell' | 'HP' | 'Lenovo' | 'ASUS' | 'MSI' | 'Acer';
type IssueType = 'Screen Damage' | 'Battery Draining' | 'Keyboard Issues' | 'Slow Performance / SSD Upgrade' | 'Motherboard Fault' | 'Overheating / Fan Noise' | 'Liquid Spill';

export default function InteractiveTools() {
  const [activeTab, setActiveTab] = useState<'estimator' | 'tracker' | 'diagnosis'>('estimator');

  // Estimate State
  const [device, setDevice] = useState<DeviceType>('Laptop');
  const [brand, setBrand] = useState<BrandType>('HP');
  const [issue, setIssue] = useState<IssueType>('Slow Performance / SSD Upgrade');
  const [showEstimate, setShowEstimate] = useState(false);

  // Tracker State
  const [ticketId, setTicketId] = useState('');
  const [trackResult, setTrackResult] = useState<any>(null);
  const [trackError, setTrackError] = useState('');

  // Diagnosis State
  const [diagStep, setDiagStep] = useState(1);
  const [diagDevice, setDiagDevice] = useState('');
  const [diagSymptom, setDiagSymptom] = useState('');
  const [diagResult, setDiagResult] = useState<any>(null);

  // MOCK TICKET DATABASE FOR THE STATUS TRACKER
  const mockTickets: Record<string, any> = {
    'SSC-775': {
      device: 'MacBook Air M1 2020',
      owner: 'Amit Sharma',
      status: 'Quality Testing',
      statusNote: 'Display replaced. Motherboard logic gates verified. Running battery cycles stress test.',
      stages: [
        { label: 'Received', done: true, date: 'July 5, 2026' },
        { label: 'Diagnosed', done: true, date: 'July 5, 2026' },
        { label: 'Repairing', done: true, date: 'July 6, 2026' },
        { label: 'Testing', done: true, date: 'July 7, 2026' },
        { label: 'Ready', done: false, date: 'Pending' }
      ]
    },
    'SSC-007': {
      device: 'ASUS ROG Strix G15',
      owner: 'Rohan Verma',
      status: 'Repairing',
      statusNote: 'Motherboard micro-soldering. Replacing failed mosfet regulator. CPU repasting in progress.',
      stages: [
        { label: 'Received', done: true, date: 'July 6, 2026' },
        { label: 'Diagnosed', done: true, date: 'July 6, 2026' },
        { label: 'Repairing', done: true, date: 'July 7, 2026' },
        { label: 'Testing', done: false, date: 'Pending' },
        { label: 'Ready', done: false, date: 'Pending' }
      ]
    },
    'SSC-101': {
      device: 'Dell Inspiron 15',
      owner: 'Kirpal Singh',
      status: 'Ready for Pickup',
      statusNote: '512GB NVMe SSD Upgrade completed. OS cloned successfully. Internal fan deep cleaned.',
      stages: [
        { label: 'Received', done: true, date: 'July 4, 2026' },
        { label: 'Diagnosed', done: true, date: 'July 4, 2026' },
        { label: 'Repairing', done: true, date: 'July 5, 2026' },
        { label: 'Testing', done: true, date: 'July 5, 2026' },
        { label: 'Ready', done: true, date: 'July 6, 2026' }
      ]
    }
  };

  // MOCK PRICING LOGIC
  const calculatePrice = () => {
    let base = 800;
    let time = 'Same Day';

    // Issue modifiers
    if (issue === 'Screen Damage') {
      base = device === 'MacBook' ? 9500 : 3500;
      time = device === 'MacBook' ? '1-2 Days' : '3 Hours';
    } else if (issue === 'Battery Draining') {
      base = device === 'MacBook' ? 4500 : 1800;
      time = '2 Hours';
    } else if (issue === 'Keyboard Issues') {
      base = device === 'MacBook' ? 5500 : 1200;
      time = '3 Hours';
    } else if (issue === 'Slow Performance / SSD Upgrade') {
      base = 2500; // includes SSD
      time = '1 Hour';
    } else if (issue === 'Motherboard Fault') {
      base = device === 'MacBook' ? 8500 : 2500;
      time = '1-2 Days';
    } else if (issue === 'Liquid Spill') {
      base = device === 'MacBook' ? 12000 : 4500;
      time = '2-3 Days';
    } else if (issue === 'Overheating / Fan Noise') {
      base = 900;
      time = '1 Hour';
    }

    // Brand modifiers
    if (brand === 'Apple') base = base * 1.25;
    else if (brand === 'MSI' || brand === 'ASUS') base = base * 1.1;

    return {
      priceRange: `₹${Math.round(base * 0.9).toLocaleString('en-IN')} - ₹${Math.round(base * 1.15).toLocaleString('en-IN')}`,
      turnaround: time
    };
  };

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    setTrackError('');
    setTrackResult(null);

    const formattedId = ticketId.trim().toUpperCase();
    if (mockTickets[formattedId]) {
      setTrackResult(mockTickets[formattedId]);
    } else {
      setTrackError('Ticket ID not found. Use SSC-775, SSC-007, or SSC-101 to test tracker.');
    }
  };

  const startDiagnosis = (deviceType: string) => {
    setDiagDevice(deviceType);
    setDiagStep(2);
  };

  const runDiagnosis = (symptom: string) => {
    setDiagSymptom(symptom);
    
    let advice = '';
    let criticality = 'info';
    let diagnosticTitle = '';

    if (symptom === 'No Power') {
      diagnosticTitle = 'Severe Power Fault or Logic Board Short';
      advice = 'Disconnect the charger immediately. Do not attempt to turn it on repeatedly as this can cause cascading shorts on the motherboard. Bring it to our lab for chip-level diagnostics.';
      criticality = 'danger';
    } else if (symptom === 'Blue Screen') {
      diagnosticTitle = 'Windows OS Corruption or RAM/SSD Degradation';
      advice = 'Often caused by failing sectors on your hard drive/SSD or corrupted system drivers. Back up files immediately. We recommend running our crystaldisk disk health scan.';
      criticality = 'warning';
    } else if (symptom === 'Liquid Damage') {
      diagnosticTitle = 'Corrosive Chemical Damage';
      advice = 'CRITICAL: Do not plug in your charger or power on the device! Shake out excess liquid, keep the keyboard facing downwards on a dry cloth, and rush it to Sector 20 within hours to prevent corrosion.';
      criticality = 'danger';
    } else if (symptom === 'Slow / Lagging') {
      diagnosticTitle = 'Thermal Throttling or Disk bottleneck';
      advice = 'Your system temperature is likely exceeding 90°C, or your traditional mechanical Hard Drive is failing. We recommend internal fan cleaning, fresh MX-4 thermal paste, and upgrading to a high-speed SSD.';
      criticality = 'success';
    }

    setDiagResult({ title: diagnosticTitle, advice, criticality });
    setDiagStep(3);
  };

  const resetDiag = () => {
    setDiagStep(1);
    setDiagDevice('');
    setDiagSymptom('');
    setDiagResult(null);
  };

  return (
    <section id="interactive-tools" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[45%] h-[45%] rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[45%] h-[45%] rounded-full bg-emerald-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] uppercase font-bold tracking-widest text-blue-600 block mb-3">
            Interactive Diagnostics
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-black tracking-tight mb-4">
            Instant Estimates & Tracking Portal
          </h2>
          <p className="text-sm text-black/50 font-light leading-relaxed">
            Get instant price transparency, diagnose laptop hardware malfunctions, or track active repair status.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex rounded-full bg-black/5 p-1 mb-8 max-w-md mx-auto">
          {[
            { id: 'estimator', label: 'Price Estimator', icon: Calculator },
            { id: 'tracker', label: 'Status Tracker', icon: ClipboardList },
            { id: 'diagnosis', label: 'Diagnosis Form', icon: ShieldAlert }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-full text-[11px] font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-black/60 hover:text-black'
              }`}
            >
              <tab.icon className="w-3.5 h-3.5" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Dynamic Card Container */}
        <div className="glass-card rounded-[28px] border border-black/5 p-8 shadow-xl min-h-[350px] flex flex-col justify-between">
          
          {/* PRICE ESTIMATOR TAB */}
          {activeTab === 'estimator' && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center animate-fade-in">
              <div className="md:col-span-7 flex flex-col gap-5">
                <div>
                  <label className="text-[10px] uppercase font-bold tracking-widest text-black/40 mb-2 block">Device Type</label>
                  <div className="grid grid-cols-2 gap-2">
                    {['Laptop', 'MacBook', 'Desktop', 'Gaming PC'].map((d) => (
                      <button
                        key={d}
                        onClick={() => { setDevice(d as any); setShowEstimate(false); }}
                        className={`py-2 px-3 rounded-xl border text-[12px] font-semibold text-center cursor-pointer transition-all ${
                          device === d ? 'border-blue-600 bg-blue-50/50 text-blue-600' : 'border-black/5 bg-white text-black/65'
                        }`}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold tracking-widest text-black/40 mb-2 block">Device Brand</label>
                  <select
                    value={brand}
                    onChange={(e) => { setBrand(e.target.value as any); setShowEstimate(false); }}
                    className="w-full py-2.5 px-3 rounded-xl border border-black/10 bg-white text-[12px] text-black focus:outline-none focus:border-blue-600"
                  >
                    {['Apple', 'Dell', 'HP', 'Lenovo', 'ASUS', 'MSI', 'Acer'].map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold tracking-widest text-black/40 mb-2 block">Core Issue</label>
                  <select
                    value={issue}
                    onChange={(e) => { setIssue(e.target.value as any); setShowEstimate(false); }}
                    className="w-full py-2.5 px-3 rounded-xl border border-black/10 bg-white text-[12px] text-black focus:outline-none focus:border-blue-600"
                  >
                    {['Screen Damage', 'Battery Draining', 'Keyboard Issues', 'Slow Performance / SSD Upgrade', 'Motherboard Fault', 'Overheating / Fan Noise', 'Liquid Spill'].map((i) => (
                      <option key={i} value={i}>{i}</option>
                    ))}
                  </select>
                </div>

                <button
                  onClick={() => setShowEstimate(true)}
                  className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-[12px] font-bold tracking-wider uppercase transition-all shadow-md mt-2 cursor-pointer"
                >
                  Calculate Estimate
                </button>
              </div>

              {/* Right Results column */}
              <div className="md:col-span-5 border-t md:border-t-0 md:border-l border-black/5 pt-6 md:pt-0 md:pl-8 h-full flex flex-col justify-center text-center md:text-left">
                {showEstimate ? (
                  <div className="flex flex-col gap-6 animate-fade-in">
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-black/40">Estimated Range</span>
                      <div className="font-display font-extrabold text-3xl text-emerald-600 mt-1">
                        {calculatePrice().priceRange}
                      </div>
                      <span className="text-[10px] text-black/50 block mt-1">(Includes components & repair charges)</span>
                    </div>

                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-black/40">Turnaround Time</span>
                      <div className="font-display font-bold text-lg text-black mt-0.5">
                        ~ {calculatePrice().turnaround}
                      </div>
                    </div>

                    <a
                      href={`https://wa.me/917986232775?text=Hi,%20I%20got%20an%20estimate%20for%20my%20${brand}%20${device}%20(${issue})%20on%20your%20website.%20I%20would%20like%20to%20book.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-emerald-600/20 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-colors text-[11px] font-bold tracking-wider uppercase"
                    >
                      <MessageCircle className="w-4 h-4 fill-current" />
                      Book on WhatsApp
                    </a>
                  </div>
                ) : (
                  <div className="py-8 flex flex-col items-center justify-center text-black/30">
                    <Wrench className="w-12 h-12 stroke-1 mb-2" />
                    <p className="text-[12px]">Configure details to view estimate</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* STATUS TRACKER TAB */}
          {activeTab === 'tracker' && (
            <div className="flex flex-col gap-6 animate-fade-in">
              <form onSubmit={handleTrack} className="flex gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-black/40" />
                  <input
                    type="text"
                    placeholder="Enter Job Ticket ID (e.g. SSC-775, SSC-007)..."
                    value={ticketId}
                    onChange={(e) => setTicketId(e.target.value.toUpperCase())}
                    className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-black/10 bg-white text-xs text-black focus:outline-none focus:border-blue-600"
                  />
                </div>
                <button
                  type="submit"
                  className="py-3.5 px-6 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-[12px] font-bold tracking-wider uppercase transition-all shadow-md cursor-pointer"
                >
                  Track
                </button>
              </form>

              {trackError && (
                <div className="p-4 rounded-xl border border-red-100 bg-red-50 text-red-700 text-[12px] flex items-center gap-2 animate-fade-in">
                  <ShieldAlert className="w-4.5 h-4.5" />
                  {trackError}
                </div>
              )}

              {trackResult && (
                <div className="border border-black/5 rounded-2xl p-6 bg-[#FAFAFA] flex flex-col gap-6 animate-fade-in">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-black/5 pb-4">
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-black/40">Device Owner</span>
                      <h4 className="font-display font-bold text-sm text-black">{trackResult.owner} ({trackResult.device})</h4>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-black/40 block sm:text-right">Current Status</span>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-blue-50 text-blue-700 text-[10px] font-bold uppercase tracking-wider mt-1">
                        <Activity className="w-3 h-3 animate-pulse" />
                        {trackResult.status}
                      </span>
                    </div>
                  </div>

                  {/* Stage Timeline */}
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
                    {trackResult.stages.map((stage: any, i: number) => (
                      <div key={i} className="flex flex-col gap-2 relative">
                        <div className="flex items-center gap-2">
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center border text-[10px] font-bold ${
                            stage.done ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white border-black/10 text-black/40'
                          }`}>
                            {stage.done ? '✓' : i + 1}
                          </div>
                          <span className={`text-[11px] font-bold ${stage.done ? 'text-black' : 'text-black/40'}`}>{stage.label}</span>
                        </div>
                        <span className="text-[9px] text-black/35 font-medium ml-8">{stage.date}</span>
                      </div>
                    ))}
                  </div>

                  <p className="text-[12px] text-black/50 font-sans font-light bg-white border border-black/5 rounded-xl p-4 leading-relaxed">
                    <strong>Engineer Update:</strong> {trackResult.statusNote}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* HARDWARE DIAGNOSIS TAB */}
          {activeTab === 'diagnosis' && (
            <div className="min-h-[300px] flex flex-col justify-between animate-fade-in">
              {/* STEP 1: SELECT DEVICE */}
              {diagStep === 1 && (
                <div className="flex flex-col gap-6">
                  <h3 className="font-display font-semibold text-base text-black">Select Your Device Type</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[
                      { label: 'Windows Laptop', id: 'Laptop', icon: Laptop },
                      { label: 'Apple MacBook', id: 'MacBook', icon: Laptop },
                      { label: 'Desktop Tower', id: 'Desktop', icon: Monitor }
                    ].map((item) => (
                      <button
                        key={item.id}
                        onClick={() => startDiagnosis(item.id)}
                        className="group p-6 rounded-2xl border border-black/5 hover:border-blue-600 bg-white hover:bg-blue-50/20 text-center flex flex-col items-center gap-4 cursor-pointer transition-all duration-300"
                      >
                        <div className="w-12 h-12 rounded-xl bg-black/5 group-hover:bg-blue-600 group-hover:text-white flex items-center justify-center text-black transition-colors duration-300">
                          <item.icon className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-bold uppercase tracking-wider text-black">{item.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 2: SELECT SYMPTOM */}
              {diagStep === 2 && (
                <div className="flex flex-col gap-6">
                  <div className="flex items-center gap-2">
                    <button onClick={resetDiag} className="text-xs text-blue-600 font-bold uppercase tracking-wider">← Back</button>
                    <span className="text-black/30">/</span>
                    <span className="text-xs text-black/50 font-medium">Diagnosing {diagDevice}</span>
                  </div>

                  <h3 className="font-display font-semibold text-base text-black">What symptom is your device showing?</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      { label: 'Dead / Won\'t turn on at all', val: 'No Power' },
                      { label: 'Turns on but screen is blank/black', val: 'No Power' },
                      { label: 'Keeps crashing with blue screen (BSOD)', val: 'Blue Screen' },
                      { label: 'Water, tea, or soda spilled on keyboard', val: 'Liquid Damage' },
                      { label: 'Extremely slow, lagging, or freezing', val: 'Slow / Lagging' },
                      { label: 'Very noisy fan / bottom gets super hot', val: 'Slow / Lagging' }
                    ].map((sym) => (
                      <button
                        key={sym.label}
                        onClick={() => runDiagnosis(sym.val)}
                        className="text-left p-4 rounded-xl border border-black/5 hover:border-blue-600 bg-white text-xs font-semibold text-black/75 hover:text-black cursor-pointer transition-colors"
                      >
                        {sym.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 3: VIEW ADVICE & NEXT STEP */}
              {diagStep === 3 && diagResult && (
                <div className="flex flex-col gap-6">
                  <div className="flex items-center gap-2">
                    <button onClick={() => setDiagStep(2)} className="text-xs text-blue-600 font-bold uppercase tracking-wider">← Back</button>
                    <span className="text-black/30">/</span>
                    <span className="text-xs text-black/50 font-medium">Diagnosis Result</span>
                  </div>

                  <div className={`p-6 rounded-2xl border flex items-start gap-4 ${
                    diagResult.criticality === 'danger' 
                      ? 'border-red-100 bg-red-50/50 text-red-900' 
                      : diagResult.criticality === 'warning'
                        ? 'border-amber-100 bg-amber-50/50 text-amber-900'
                        : 'border-emerald-100 bg-emerald-50/50 text-emerald-900'
                  }`}>
                    <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-sm shrink-0">
                      {diagResult.criticality === 'danger' ? (
                        <ShieldAlert className="w-5 h-5 text-red-600" />
                      ) : (
                        <AlertTriangle className={`w-5 h-5 ${diagResult.criticality === 'warning' ? 'text-amber-600' : 'text-emerald-600'}`} />
                      )}
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-base mb-2">{diagResult.title}</h4>
                      <p className="text-[12px] leading-relaxed font-sans font-light opacity-90">{diagResult.advice}</p>
                    </div>
                  </div>

                  {/* Call to Actions based on result */}
                  <div className="flex flex-col sm:flex-row gap-4 border-t border-black/5 pt-6 mt-4">
                    <a
                      href={`https://wa.me/917986232775?text=Hi,%20I%20diagnosed%20my%20${diagDevice}%20on%20your%20site.%20Issue:%20${diagSymptom}.%20Need%20to%20schedule%20pickup/repair.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 py-4 px-6 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-bold tracking-wider uppercase shadow-md"
                    >
                      Schedule Free Pickup
                      <ArrowRight className="w-4 h-4" />
                    </a>
                    <button
                      onClick={resetDiag}
                      className="py-4 px-6 rounded-xl border border-black/10 text-black hover:bg-black/5 text-[11px] font-bold tracking-wider uppercase transition-colors cursor-pointer"
                    >
                      Restart Diagnosis
                    </button>
                  </div>
                </div>
              )}

            </div>
          )}

        </div>
      </div>
    </section>
  );
}
