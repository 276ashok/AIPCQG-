import React, { useState } from 'react';
import { 
  Accessibility, 
  CheckCircle2, 
  AlertCircle, 
  Eye, 
  EyeOff, 
  Volume2, 
  Search,
  Filter,
  ChevronDown,
  ChevronUp,
  Info,
  ExternalLink,
  MousePointer2,
  Palette,
  Type as TypeIcon,
  Zap
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SectionHeader } from '../../common/SectionHeader';

interface WCAGCriterion {
  id: string;
  title: string;
  level: 'A' | 'AA' | 'AAA';
  version: '2.1' | '2.2';
  status: 'Pass' | 'Fail' | 'Manual';
  description: string;
  remediation?: string;
}

const WCAG_CHECKLIST: WCAGCriterion[] = [
  {
    id: '1.1.1',
    title: 'Non-text Content',
    level: 'A',
    version: '2.1',
    status: 'Fail',
    description: 'All non-text content that is presented to the user has a text alternative that serves the equivalent purpose.',
    remediation: 'Add alt text to the hero image on the homepage.'
  },
  {
    id: '1.4.3',
    title: 'Contrast (Minimum)',
    level: 'AA',
    version: '2.1',
    status: 'Fail',
    description: 'The visual presentation of text and images of text has a contrast ratio of at least 4.5:1.',
    remediation: 'Increase contrast for the footer text (#94A3B8 on #F8FAFC is only 2.4:1).'
  },
  {
    id: '2.1.1',
    title: 'Keyboard',
    level: 'A',
    version: '2.1',
    status: 'Pass',
    description: 'All functionality of the content is operable through a keyboard interface.',
  },
  {
    id: '2.4.3',
    title: 'Focus Order',
    level: 'A',
    version: '2.1',
    status: 'Pass',
    description: 'If a Web page can be navigated sequentially and the navigation sequences affect meaning or operation, focusable components receive focus in an order that preserves meaning and operability.',
  },
  {
    id: '2.4.7',
    title: 'Focus Visible',
    level: 'AA',
    version: '2.1',
    status: 'Manual',
    description: 'Any keyboard operable user interface has a mode of operation where the keyboard focus indicator is visible.',
  },
  {
    id: '2.4.11',
    title: 'Focus Not Obscured (Minimum)',
    level: 'AA',
    version: '2.2',
    status: 'Fail',
    description: 'When a user interface component receives keyboard focus, at least a portion of the component is not obscured by another author-created component.',
    remediation: 'The sticky header obscures the focus indicator of the first link in the main content when tabbing.'
  },
  {
    id: '2.5.7',
    title: 'Dragging Movements',
    level: 'AA',
    version: '2.2',
    status: 'Pass',
    description: 'All functionality that uses a dragging movement for operation can be achieved by a single pointer without dragging, unless dragging is essential.',
  },
  {
    id: '2.5.8',
    title: 'Target Size (Minimum)',
    level: 'AA',
    version: '2.2',
    status: 'Fail',
    description: 'The size of the target for pointer inputs is at least 24 by 24 CSS pixels.',
    remediation: 'Increase padding for mobile navigation icons.'
  },
  {
    id: '3.2.6',
    title: 'Consistent Help',
    level: 'A',
    version: '2.2',
    status: 'Pass',
    description: 'If a Web page contains help mechanisms, they are located in the same relative order on each page.',
  },
  {
    id: '3.3.2',
    title: 'Labels or Instructions',
    level: 'A',
    version: '2.1',
    status: 'Pass',
    description: 'Labels or instructions are provided when content requires user input.',
  },
  {
    id: '4.1.2',
    title: 'Name, Role, Value',
    level: 'A',
    version: '2.1',
    status: 'Fail',
    description: 'For all user interface components, the name and role can be programmatically determined; states, properties, and values that can be set by the user can be programmatically set.',
    remediation: 'Add aria-expanded attribute to the mobile menu toggle.'
  }
];

type BlindnessType = 'none' | 'protanopia' | 'deuteranopia' | 'tritanopia' | 'achromatopsia';

export const AccessibilityView: React.FC = () => {
  const [blindnessMode, setBlindnessMode] = useState<BlindnessType>('none');
  const [isScreenReaderActive, setIsScreenReaderActive] = useState(false);
  const [expandedCriteria, setExpandedCriteria] = useState<string[]>([]);
  const [inspectMode, setInspectMode] = useState(false);
  const [inspectedElement, setInspectedElement] = useState<{
    role: string;
    name: string;
    state: string;
    description: string;
  } | null>(null);

  // Contrast Checker State
  const [fgColor, setFgColor] = useState('#94A3B8');
  const [bgColor, setBgColor] = useState('#F8FAFC');

  const calculateContrast = (hex1: string, hex2: string) => {
    const getRGB = (hex: string) => {
      const r = parseInt(hex.slice(1, 3), 16) / 255;
      const g = parseInt(hex.slice(3, 5), 16) / 255;
      const b = parseInt(hex.slice(5, 7), 16) / 255;
      const getL = (v: number) => v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
      return 0.2126 * getL(r) + 0.7152 * getL(g) + 0.0722 * getL(b);
    };
    const l1 = getRGB(hex1);
    const l2 = getRGB(hex2);
    const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
    return ratio.toFixed(2);
  };

  const contrastRatio = calculateContrast(fgColor, bgColor);
  const passesAA = parseFloat(contrastRatio) >= 4.5;
  const passesAAA = parseFloat(contrastRatio) >= 7;

  const toggleCriterion = (id: string) => {
    setExpandedCriteria(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const getBlindnessFilter = () => {
    switch (blindnessMode) {
      case 'protanopia': return 'grayscale(0.5) sepia(0.5) hue-rotate(-30deg)';
      case 'deuteranopia': return 'grayscale(0.5) sepia(0.5) hue-rotate(30deg)';
      case 'tritanopia': return 'grayscale(0.3) sepia(0.2) hue-rotate(180deg)';
      case 'achromatopsia': return 'grayscale(1)';
      default: return 'none';
    }
  };

  const simulateInspect = () => {
    setInspectMode(!inspectMode);
    if (!inspectMode) {
      setInspectedElement({
        role: 'button',
        name: 'Submit Payment',
        state: 'Enabled',
        description: 'Submits the checkout form and processes the transaction.'
      });
    } else {
      setInspectedElement(null);
    }
  };

  return (
    <div className="space-y-10 pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight mb-2">Accessibility Compliance</h2>
          <p className="text-slate-500 font-medium">WCAG 2.1/2.2 Governance & Simulation Tools</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setIsScreenReaderActive(!isScreenReaderActive)}
            className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${
              isScreenReaderActive ? 'bg-indigo-600 text-white shadow-lg' : 'bg-white text-slate-600 border border-slate-200'
            }`}
          >
            <Volume2 size={16} />
            {isScreenReaderActive ? 'Screen Reader: ON' : 'Screen Reader: OFF'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: WCAG Checklist */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-200">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl">
                  <Filter size={20} />
                </div>
                <h3 className="text-xl font-black text-slate-900 tracking-tight">WCAG 2.1/2.2 Checklist</h3>
              </div>
              <div className="flex gap-2">
                <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-[10px] font-black uppercase tracking-widest">Version 2.2</span>
              </div>
            </div>

            <div className="space-y-4">
              {WCAG_CHECKLIST.map((criterion) => (
                <div 
                  key={criterion.id}
                  className={`border rounded-3xl transition-all overflow-hidden ${
                    expandedCriteria.includes(criterion.id) ? 'border-indigo-500 shadow-md' : 'border-slate-100'
                  }`}
                >
                  <button 
                    onClick={() => toggleCriterion(criterion.id)}
                    className="w-full flex items-center justify-between p-6 text-left hover:bg-slate-50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        criterion.status === 'Pass' ? 'bg-emerald-100 text-emerald-600' :
                        criterion.status === 'Fail' ? 'bg-red-100 text-red-600' :
                        'bg-amber-100 text-amber-600'
                      }`}>
                        {criterion.status === 'Pass' ? <CheckCircle2 size={20} /> :
                         criterion.status === 'Fail' ? <AlertCircle size={20} /> :
                         <Info size={20} />}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{criterion.id}</span>
                          <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest ${
                            criterion.level === 'AAA' ? 'bg-purple-100 text-purple-700' :
                            criterion.level === 'AA' ? 'bg-blue-100 text-blue-700' :
                            'bg-slate-100 text-slate-700'
                          }`}>Level {criterion.level}</span>
                        </div>
                        <h4 className="text-sm font-black text-slate-900">{criterion.title}</h4>
                      </div>
                    </div>
                    {expandedCriteria.includes(criterion.id) ? <ChevronUp size={20} className="text-slate-400" /> : <ChevronDown size={20} className="text-slate-400" />}
                  </button>

                  <AnimatePresence>
                    {expandedCriteria.includes(criterion.id) && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="px-6 pb-6"
                      >
                        <div className="pt-4 border-t border-slate-50 space-y-4">
                          <p className="text-sm text-slate-500 leading-relaxed">{criterion.description}</p>
                          {criterion.remediation && (
                            <div className="p-4 bg-red-50 rounded-2xl border border-red-100">
                              <p className="text-[10px] font-black text-red-600 uppercase tracking-widest mb-1">Remediation Required</p>
                              <p className="text-sm text-red-800 font-medium">{criterion.remediation}</p>
                            </div>
                          )}
                          <div className="flex items-center gap-4">
                            <button className="text-[10px] font-black text-indigo-600 uppercase tracking-widest flex items-center gap-1 hover:underline">
                              Technical Docs <ExternalLink size={12} />
                            </button>
                            <button className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1 hover:underline">
                              View Examples
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Simulation Tools */}
        <div className="space-y-8">
          {/* Contrast Checker */}
          <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-200">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl">
                <Palette size={20} />
              </div>
              <h3 className="text-xl font-black text-slate-900 tracking-tight">Contrast Checker</h3>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Foreground</label>
                  <div className="flex items-center gap-2">
                    <input 
                      type="color" 
                      value={fgColor} 
                      onChange={(e) => setFgColor(e.target.value)}
                      className="w-10 h-10 rounded-lg cursor-pointer border-none"
                    />
                    <input 
                      type="text" 
                      value={fgColor} 
                      onChange={(e) => setFgColor(e.target.value)}
                      className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-mono uppercase"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Background</label>
                  <div className="flex items-center gap-2">
                    <input 
                      type="color" 
                      value={bgColor} 
                      onChange={(e) => setBgColor(e.target.value)}
                      className="w-10 h-10 rounded-lg cursor-pointer border-none"
                    />
                    <input 
                      type="text" 
                      value={bgColor} 
                      onChange={(e) => setBgColor(e.target.value)}
                      className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-mono uppercase"
                    />
                  </div>
                </div>
              </div>

              <div 
                className="rounded-3xl p-8 text-center border border-slate-100 shadow-inner"
                style={{ backgroundColor: bgColor, color: fgColor }}
              >
                <div className="flex flex-col items-center gap-2">
                  <TypeIcon size={32} />
                  <p className="text-lg font-bold">Sample Text Preview</p>
                  <p className="text-xs opacity-80">The quick brown fox jumps over the lazy dog.</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="bg-slate-50 rounded-2xl p-4 text-center">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Ratio</p>
                  <p className={`text-xl font-black ${parseFloat(contrastRatio) < 4.5 ? 'text-red-500' : 'text-emerald-600'}`}>{contrastRatio}:1</p>
                </div>
                <div className="bg-slate-50 rounded-2xl p-4 text-center">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">WCAG AA</p>
                  <p className={`text-xs font-black uppercase ${passesAA ? 'text-emerald-600' : 'text-red-500'}`}>{passesAA ? 'Pass' : 'Fail'}</p>
                </div>
                <div className="bg-slate-50 rounded-2xl p-4 text-center">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">WCAG AAA</p>
                  <p className={`text-xs font-black uppercase ${passesAAA ? 'text-emerald-600' : 'text-red-500'}`}>{passesAAA ? 'Pass' : 'Fail'}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Color Blindness Simulation */}
          <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-200">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 bg-amber-50 text-amber-600 rounded-2xl">
                <Eye size={20} />
              </div>
              <h3 className="text-xl font-black text-slate-900 tracking-tight">Vision Simulation</h3>
            </div>

            <div className="space-y-6">
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Simulation Type</label>
                <select 
                  value={blindnessMode}
                  onChange={(e) => setBlindnessMode(e.target.value as BlindnessType)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold focus:ring-2 focus:ring-amber-500 outline-none appearance-none cursor-pointer"
                >
                  <option value="none">Normal Vision</option>
                  <option value="protanopia">Protanopia (Red-blind)</option>
                  <option value="deuteranopia">Deuteranopia (Green-blind)</option>
                  <option value="tritanopia">Tritanopia (Blue-blind)</option>
                  <option value="achromatopsia">Achromatopsia (Total color-blind)</option>
                </select>
              </div>

              <div className="relative rounded-3xl overflow-hidden border border-slate-200 aspect-video bg-slate-100">
                <div 
                  className="w-full h-full transition-all duration-500"
                  style={{ 
                    filter: getBlindnessFilter(),
                    backgroundImage: 'url("https://picsum.photos/seed/accessibility/800/450")',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                    <div className="text-white">
                      <p className="text-xs font-bold opacity-80 mb-1">Previewing:</p>
                      <h4 className="text-lg font-black tracking-tight">Checkout Payment Section</h4>
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-xs text-slate-500 leading-relaxed italic">
                * This simulation approximates how colors appear to users with different types of color vision deficiency.
              </p>
            </div>
          </div>

          {/* Screen Reader Simulation */}
          <div className="bg-slate-900 rounded-[2.5rem] p-8 shadow-2xl text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Volume2 size={120} />
            </div>
            
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-8">
                <div className="p-3 bg-white/10 text-white rounded-2xl">
                  <MousePointer2 size={20} />
                </div>
                <h3 className="text-xl font-black tracking-tight">A11y Inspector</h3>
              </div>

              <div className="space-y-6">
                <button 
                  onClick={simulateInspect}
                  className={`w-full py-4 rounded-2xl text-xs font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${
                    inspectMode ? 'bg-emerald-500 text-white shadow-lg' : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  {inspectMode ? <EyeOff size={16} /> : <Search size={16} />}
                  {inspectMode ? 'Stop Inspection' : 'Start Element Inspection'}
                </button>

                {inspectMode && inspectedElement && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white/5 rounded-3xl p-6 border border-white/10 space-y-4"
                  >
                    <div>
                      <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Role</p>
                      <p className="text-sm font-mono text-emerald-400">{inspectedElement.role}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Accessible Name</p>
                      <p className="text-sm font-bold">"{inspectedElement.name}"</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">State</p>
                      <p className="text-sm text-slate-300">{inspectedElement.state}</p>
                    </div>
                    <div className="pt-4 border-t border-white/10">
                      <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Screen Reader Announcement</p>
                      <div className="p-3 bg-black/40 rounded-xl border border-white/5 italic text-xs text-slate-400">
                        "{inspectedElement.name}, {inspectedElement.role}. {inspectedElement.description}"
                      </div>
                    </div>
                  </motion.div>
                )}

                {!inspectMode && (
                  <div className="p-6 bg-white/5 rounded-3xl border border-dashed border-white/20 text-center">
                    <p className="text-xs text-slate-400">Click "Start Element Inspection" to analyze accessibility properties of UI components.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

