import React from 'react';
import { Device, DeviceStatus } from '../types';
import { STATUS_DETAILS } from '../constants';

interface DeviceListProps {
  devices: Device[];
  selectedDeviceId: string | null;
  onSelectDevice: (id: string) => void;
  onAddDeviceClick: () => void;
}

const DeviceList: React.FC<DeviceListProps> = ({ devices, selectedDeviceId, onSelectDevice, onAddDeviceClick }) => {
  return (
    <aside className="w-64 bg-gray-800 p-4 flex flex-col border-r border-gray-700">
      <h2 className="text-lg font-semibold mb-4 text-white">Monitored Devices</h2>
      <div className="flex-grow overflow-y-auto">
        {devices.map((device) => {
          const status = STATUS_DETAILS[device.status] || { label: 'Unknown', color: 'bg-gray-500' };
          const isSelected = device.id === selectedDeviceId;
          
          return (
            <button
              key={device.id}
              onClick={() => onSelectDevice(device.id)}
              className={`w-full text-left p-3 mb-2 rounded-lg flex items-center justify-between transition-colors duration-200 ${
                isSelected ? 'bg-blue-600/50' : 'hover:bg-gray-700'
              }`}
            >
              <div>
                <p className={`font-semibold ${isSelected ? 'text-white' : 'text-gray-200'}`}>{device.name}</p>
                <p className="text-xs text-gray-400">{device.location.name}</p>
              </div>
              <div className="flex items-center space-x-2">
                <span className={`w-3 h-3 rounded-full ${status.color} ${device.status === DeviceStatus.FAULT ? 'animate-pulse-fast' : ''}`}></span>
              </div>
            </button>
          );
        })}
      </div>
      <div className="mt-auto pt-4 border-t border-gray-700">
        <button
          onClick={onAddDeviceClick}
          className="w-full flex items-center justify-center p-2 rounded-lg bg-blue-600/30 hover:bg-blue-600/60 text-blue-200 transition-colors duration-200"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
          </svg>
          Add New Device
        </button>
      </div>
    </aside>
  );
};

export default DeviceList;