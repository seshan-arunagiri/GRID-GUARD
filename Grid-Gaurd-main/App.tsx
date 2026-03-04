import React, { useState, useEffect, useCallback } from 'react';
import { Device, DeviceStatus, FaultType, CurrentDataPoint, Location } from './types';
import { MAX_HISTORY_LENGTH } from './constants';
import Header from './components/Header';
import DeviceList from './components/DeviceList';
import DeviceDetails from './components/DeviceDetails';
import AddDeviceModal from './components/AddDeviceModal';

// --- Initial Mock Data ---
const initialDevices: Device[] = [
  {
    id: 'ESP32-A1',
    name: 'Substation A-1',
    location: { lat: 11.0766, lon: 77.1420, name: 'Tiruppur, Tamil Nadu' },
    status: DeviceStatus.NORMAL,
    faultType: FaultType.NONE,
    currentHistory: Array(MAX_HISTORY_LENGTH).fill(0).map((_, i) => ({ time: Date.now() - (MAX_HISTORY_LENGTH - i) * 200, current: 0.1 + Math.random() * 0.1 })),
    currentReading: 0.15,
  },
  {
    id: 'ESP32-B2',
    name: 'Industrial Park B-2',
    location: { lat: 13.0827, lon: 80.2707, name: 'Chennai, Tamil Nadu' },
    status: DeviceStatus.NORMAL,
    faultType: FaultType.NONE,
    currentHistory: Array(MAX_HISTORY_LENGTH).fill(0).map((_, i) => ({ time: Date.now() - (MAX_HISTORY_LENGTH - i) * 200, current: 0.2 + Math.random() * 0.1 })),
    currentReading: 0.25,
  },
  {
    id: 'ESP32-C3',
    name: 'Residential Zone C-3',
    location: { lat: 12.9716, lon: 77.5946, name: 'Bengaluru, Karnataka' },
    status: DeviceStatus.FAULT,
    faultType: FaultType.SHORT_CIRCUIT,
    currentHistory: Array(MAX_HISTORY_LENGTH).fill(0).map((_, i) => ({ time: Date.now() - (MAX_HISTORY_LENGTH - i) * 200, current: i > 40 ? 15 + Math.random() * 2 : 0.1 + Math.random() * 0.1 })),
    currentReading: 15.8,
  },
];

// --- Simulation Logic ---
const simulateDataUpdate = (devices: Device[]): Device[] => {
  return devices.map(device => {
    let newCurrent = device.currentReading;
    let newStatus = device.status;
    let newFaultType = device.faultType;

    if (device.status === DeviceStatus.PAUSED) {
        // Paused state after clearing a fault
        newCurrent = 0.1 + Math.random() * 0.05; // Stabilizing
    } else if (device.status === DeviceStatus.ISOLATED) {
        newCurrent = 0.0; // Relay tripped
    } else if (device.status === DeviceStatus.FAULT) {
        // Maintain fault current
        switch(device.faultType) {
            case FaultType.SHORT_CIRCUIT: newCurrent = 15 + Math.random() * 2; break;
            case FaultType.LINE_TO_GROUND: newCurrent = 8 + Math.random(); break;
            case FaultType.OPEN_CIRCUIT: newCurrent = 0.0; break;
            default: newCurrent = 0.1 + Math.random() * 0.1;
        }
    } else { // NORMAL
        newCurrent = 0.15 + Math.random() * 0.2;
        // Randomly trigger a fault
        if (Math.random() < 0.005) {
            newStatus = DeviceStatus.FAULT;
            const faultTypes = [FaultType.SHORT_CIRCUIT, FaultType.OPEN_CIRCUIT, FaultType.LINE_TO_GROUND];
            newFaultType = faultTypes[Math.floor(Math.random() * faultTypes.length)];
        }
    }

    const newHistory = [...device.currentHistory, { time: Date.now(), current: newCurrent }].slice(-MAX_HISTORY_LENGTH);
    
    return { ...device, currentReading: newCurrent, status: newStatus, faultType: newFaultType, currentHistory: newHistory };
  });
};


const App: React.FC = () => {
  const [devices, setDevices] = useState<Device[]>(initialDevices);
  const [selectedDeviceId, setSelectedDeviceId] = useState<string | null>(initialDevices[0].id);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setDevices(d => simulateDataUpdate(d));
    }, 500); // Update data every 500ms for a live feel

    return () => clearInterval(interval);
  }, []);

  const handleSelectDevice = (id: string) => {
    setSelectedDeviceId(id);
  };

  const handleControlRelay = useCallback((id: string, state: 'ON' | 'OFF') => {
    setDevices(prevDevices => prevDevices.map(d => {
        if (d.id === id) {
            if (state === 'OFF') {
                return { ...d, status: DeviceStatus.ISOLATED, faultType: d.faultType === FaultType.NONE ? FaultType.OPEN_CIRCUIT : d.faultType };
            } else {
                return { ...d, status: DeviceStatus.NORMAL, faultType: FaultType.NONE };
            }
        }
        return d;
    }));
  }, []);

  const handleClearFault = useCallback((id: string) => {
    setDevices(prevDevices => prevDevices.map(d => {
        if (d.id === id) {
            // Enter a temporary paused/stabilizing state
            setTimeout(() => {
                 setDevices(currentDevices => currentDevices.map(dev => {
                     if(dev.id === id) {
                         return { ...dev, status: DeviceStatus.NORMAL, faultType: FaultType.NONE };
                     }
                     return dev;
                 }))
            }, 3000); // Stabilize for 3 seconds
            return { ...d, status: DeviceStatus.PAUSED, faultType: FaultType.NONE };
        }
        return d;
    }));
  }, []);

  const handleAddNewDevice = (newDevice: Device) => {
    setDevices(prevDevices => [...prevDevices, newDevice]);
    setSelectedDeviceId(newDevice.id);
  };

  const selectedDevice = devices.find(d => d.id === selectedDeviceId);

  return (
    <div className="h-screen w-screen flex flex-col font-sans">
      <Header />
      <div className="flex flex-grow overflow-hidden">
        <DeviceList
          devices={devices}
          selectedDeviceId={selectedDeviceId}
          onSelectDevice={handleSelectDevice}
          onAddDeviceClick={() => setIsAddModalOpen(true)}
        />
        {selectedDevice ? (
           <DeviceDetails 
            device={selectedDevice} 
            onControlRelay={handleControlRelay}
            onClearFault={handleClearFault}
           />
        ) : (
             <div className="flex-grow flex items-center justify-center p-4 bg-gray-900">
                <div className="text-center">
                <h2 className="text-2xl font-bold text-gray-400">No Device Selected</h2>
                <p className="text-gray-500">Please select a device from the list to view its details.</p>
                </div>
            </div>
        )}
      </div>
       <AddDeviceModal 
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddDevice={handleAddNewDevice}
      />
    </div>
  );
};

export default App;