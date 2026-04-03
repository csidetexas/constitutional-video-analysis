import React, { useState } from 'react';
import { Tag, Save, ChevronRight } from 'lucide-react';

function Annotation() {
  const [selectedFrame, setSelectedFrame] = useState(0);
  const [selectedLabels, setSelectedLabels] = useState(['weapon', 'restraint']);

  const availableLabels = ['weapon', 'restraint', 'taser', 'handcuffs', 'searching', 'striking', 'detaining'];

  return (
    <div className="p-8 space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold flex items-center gap-2">
            <Tag className="text-blue-500" />
            Annotation & Scene Labeling
          </h2>
          <p className="text-gray-400">Manual review and clause alignment pipeline</p>
        </div>
        <button className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded flex items-center gap-2 font-semibold">
          <Save size={18} /> Save & Export Batch
        </button>
      </div>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-9">
          <div className="bg-black rounded-xl border border-gray-700 relative overflow-hidden h-[500px] flex items-center justify-center">
            <div className="absolute top-4 left-4 bg-blue-900/50 text-blue-300 px-3 py-1 rounded-full text-sm font-bold border border-blue-700">
              Frame: {selectedFrame}
            </div>
            <div className="text-gray-600 italic">[Active Annotation Frame View]</div>

            <div className="absolute border-2 border-red-500 rounded-sm" style={{ top: '30%', left: '40%', width: '100px', height: '150px' }}>
              <span className="absolute -top-6 left-0 bg-red-500 text-white text-[10px] px-1 font-bold">WEAPON 95%</span>
            </div>
            <div className="absolute border-2 border-blue-500 rounded-sm" style={{ top: '50%', left: '20%', width: '80px', height: '120px' }}>
              <span className="absolute -top-6 left-0 bg-blue-500 text-white text-[10px] px-1 font-bold">RESTRAINT 88%</span>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between bg-gray-800 p-4 rounded-lg border border-gray-700">
            <div className="flex gap-4">
              <button className="p-2 hover:bg-gray-700 rounded">⏮</button>
              <button className="p-2 hover:bg-gray-700 rounded">▶</button>
              <button className="p-2 hover:bg-gray-700 rounded">⏭</button>
            </div>
            <div className="flex-1 mx-8 h-2 bg-gray-700 rounded-full relative">
              <div className="absolute left-1/4 w-4 h-4 bg-blue-500 rounded-full -top-1 border-2 border-white cursor-pointer shadow-lg"></div>
            </div>
            <div className="text-sm font-mono text-gray-400">00:45 / 12:30</div>
          </div>
        </div>

        <div className="col-span-3 space-y-6">
          <div className="bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-700">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <ChevronRight size={18} className="text-blue-400" />
              Multi-label Detection
            </h3>
            <div className="flex flex-wrap gap-2">
              {availableLabels.map(label => (
                <button
                  key={label}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${selectedLabels.includes(label) ? 'bg-blue-600 text-white shadow-md' : 'bg-gray-700 text-gray-400 hover:bg-gray-600'}`}
                  onClick={() => setSelectedLabels(prev => prev.includes(label) ? prev.filter(l => l !== label) : [...prev, label])}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-700">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <ChevronRight size={18} className="text-purple-400" />
              Clause Suggestion
            </h3>
            <div className="p-3 bg-purple-900/20 border border-purple-500/30 rounded-lg text-sm text-purple-300">
              <p className="font-bold mb-1">CLIP Suggestion:</p>
              <p>4th Amendment: Unreasonable Seizure</p>
            </div>
            <button className="mt-4 w-full bg-gray-700 hover:bg-gray-600 text-xs py-2 rounded border border-gray-600">
              Change Clause Alignment
            </button>
          </div>

          <div className="bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-700">
            <h3 className="font-semibold mb-2">Export Batches</h3>
            <div className="text-xs space-y-2 text-gray-400">
              <button className="w-full text-left p-2 hover:bg-gray-700 rounded">→ YOLO Training Set</button>
              <button className="w-full text-left p-2 hover:bg-gray-700 rounded">→ MoViNet Action Batch</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Annotation;
