
import React, { useState } from 'react';
import { Device, DeviceStatus, FaultType, GeminiAnalysis } from '../types';
import { STATUS_DETAILS, FAULT_TYPE_DETAILS } from '../constants';
import StatCard from './StatCard';
import CurrentChart from './CurrentChart';
import MapView from './MapView';
import { analyzeFault } from '../services/geminiService';

// Icons
const StatusIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const AlertIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>;
const CurrentIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>;
const AiIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" /></svg>;

const GeminiAnalysisModal: React.FC<{ analysis: GeminiAnalysis, onClose: () => void }> = ({ analysis, onClose }) => (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
        <div className="bg-gray-800 rounded-lg p-6 max-w-2xl w-full border border-gray-700 shadow-xl">
            <h2 className="text-xl font-bold mb-4 text-blue-300 flex items-center"><AiIcon /> AI Fault Analysis</h2>
            <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-2">
                <div>
                    <h3 className="font-semibold text-lg text-gray-200">Summary</h3>
                    <p className="text-gray-300 bg-gray-700/50 p-3 rounded-md mt-1">{analysis.summary}</p>
                </div>
                <div>
                    <h3 className="font-semibold text-lg text-gray-200">Potential Causes</h3>
                    <ul className="list-disc list-inside space-y-1 mt-1 text-gray-300 bg-gray-700/50 p-3 rounded-md">
                        {analysis.potentialCauses.map((cause, i) => <li key={i}>{cause}</li>)}
                    </ul>
                </div>
                <div>
                    <h3 className="font-semibold text-lg text-gray-200">Safety Precautions</h3>
                    <ul className="list-disc list-inside space-y-1 mt-1 text-yellow-300 bg-yellow-900/30 p-3 rounded-md border border-yellow-700">
                        {analysis.safetyPrecautions.map((precaution, i) => <li key={i}>{precaution}</li>)}
                    </ul>
                </div>
            </div>
            <button onClick={onClose} className="mt-6 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg w-full transition-colors">Close</button>
        </div>
    </div>
);


interface DeviceDetailsProps {
  device: Device;
  onControlRelay: (id: string, state: 'ON' | 'OFF') => void;
  onClearFault: (id: string) => void;
}

const DeviceDetails: React.FC<DeviceDetailsProps> = ({ device, onControlRelay, onClearFault }) => {
  const [analysis, setAnalysis] = useState<GeminiAnalysis | null>(null);
  const [isLoadingAnalysis, setIsLoadingAnalysis] = useState(false);

  const status = STATUS_DETAILS[device.status];
  const fault = FAULT_TYPE_DETAILS[device.faultType];

  const handleAnalyzeFault = async () => {
    setIsLoadingAnalysis(true);
    const result = await analyzeFault(device);
    setAnalysis(result);
    setIsLoadingAnalysis(false);
  };

  if (!device) {
    return (
      <div className="flex-grow flex items-center justify-center p-4">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-400">Select a device</h2>
          <p className="text-gray-500">Choose a device from the list to view its details.</p>
        </div>
      </div>
    );
  }

  const isRelayOn = device.status !== DeviceStatus.ISOLATED;

  return (
    <main className="flex-grow p-6 bg-gray-900 overflow-y-auto">
      <h2 className="text-2xl font-bold mb-4 text-white">{device.name}</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
        <StatCard icon={<StatusIcon />} label="Status" value={status.label} color={status.color.replace('bg-','text-')} />
        <StatCard icon={<AlertIcon />} label="Fault Type" value={fault.label} color={device.status === DeviceStatus.FAULT ? 'text-red-400' : 'text-gray-200'} />
        <StatCard icon={<CurrentIcon />} label="Live Current" value={`${device.currentReading.toFixed(2)} A`} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
            <CurrentChart data={device.currentHistory} />
        </div>
        <MapView location={device.location} />
      </div>
      
      <div className="bg-gray-800 p-4 rounded-lg flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-gray-400 text-sm">Device Controls & Actions</p>
        <div className="flex items-center space-x-4">
          {device.status === DeviceStatus.FAULT && (
             <button 
                onClick={handleAnalyzeFault}
                disabled={isLoadingAnalysis}
                className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded-lg flex items-center transition-colors disabled:bg-purple-800 disabled:cursor-not-allowed">
                {isLoadingAnalysis ? (
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                ) : <AiIcon />}
                {isLoadingAnalysis ? 'Analyzing...' : 'Analyze Fault'}
            </button>
          )}
          <button 
            onClick={() => onControlRelay(device.id, isRelayOn ? 'OFF' : 'ON')}
            className={`font-bold py-2 px-4 rounded-lg transition-colors ${
              isRelayOn
                ? 'bg-yellow-600 hover:bg-yellow-700 text-white'
                : 'bg-green-600 hover:bg-green-700 text-white'
            }`}
          >
            {isRelayOn ? 'Trip Relay (Isolate)' : 'Restore Power'}
          </button>
          <button 
            onClick={() => onClearFault(device.id)}
            disabled={device.status !== DeviceStatus.FAULT && device.status !== DeviceStatus.ISOLATED}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition-colors disabled:bg-gray-600 disabled:cursor-not-allowed"
          >
            Clear Fault
          </button>
        </div>
      </div>
      {analysis && <GeminiAnalysisModal analysis={analysis} onClose={() => setAnalysis(null)} />}
    </main>
  );
};

export default DeviceDetails;
