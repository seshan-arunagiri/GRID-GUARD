import React, { useState, FormEvent } from 'react';
import { Device, DeviceStatus, FaultType } from '../types';
import { MAX_HISTORY_LENGTH } from '../constants';

interface AddDeviceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddDevice: (device: Device) => void;
}

const AddDeviceModal: React.FC<AddDeviceModalProps> = ({ isOpen, onClose, onAddDevice }) => {
  const [id, setId] = useState('');
  const [name, setName] = useState('');
  const [locationName, setLocationName] = useState('');
  const [lat, setLat] = useState('');
  const [lon, setLon] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!id || !name || !locationName || !lat || !lon) {
      setError('All fields are required.');
      return;
    }

    const newDevice: Device = {
      id,
      name,
      location: {
        lat: parseFloat(lat),
        lon: parseFloat(lon),
        name: locationName,
      },
      status: DeviceStatus.NORMAL,
      faultType: FaultType.NONE,
      currentHistory: Array(MAX_HISTORY_LENGTH).fill({ time: Date.now(), current: 0 }),
      currentReading: 0,
    };

    onAddDevice(newDevice);
    // Reset form and close
    setId('');
    setName('');
    setLocationName('');
    setLat('');
    setLon('');
    setError('');
    onClose();
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
      <div className="bg-gray-800 rounded-lg p-8 max-w-md w-full border border-gray-700 shadow-xl">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-white">Add New IoT Device</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white text-3xl leading-none">&times;</button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="deviceId" className="block text-sm font-medium text-gray-300">Device ID</label>
            <input type="text" id="deviceId" value={id} onChange={(e) => setId(e.target.value)} placeholder="e.g., ESP32-D4" className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500" required />
          </div>
          <div>
            <label htmlFor="deviceName" className="block text-sm font-medium text-gray-300">Device Name</label>
            <input type="text" id="deviceName" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g., Substation D-4" className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500" required />
          </div>
          <div>
            <label htmlFor="locationName" className="block text-sm font-medium text-gray-300">Location Name</label>
            <input type="text" id="locationName" value={locationName} onChange={(e) => setLocationName(e.target.value)} placeholder="e.g., Coimbatore, Tamil Nadu" className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500" required />
          </div>
          <div className="flex space-x-4">
            <div className="flex-1">
              <label htmlFor="latitude" className="block text-sm font-medium text-gray-300">Latitude</label>
              <input type="number" id="latitude" value={lat} onChange={(e) => setLat(e.target.value)} placeholder="e.g., 11.0168" step="any" min="-90" max="90" className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500" required />
            </div>
            <div className="flex-1">
              <label htmlFor="longitude" className="block text-sm font-medium text-gray-300">Longitude</label>
              <input type="number" id="longitude" value={lon} onChange={(e) => setLon(e.target.value)} placeholder="e.g., 76.9558" step="any" min="-180" max="180" className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500" required />
            </div>
          </div>
          {error && <p className="text-sm text-red-400">{error}</p>}
          <div className="flex justify-end space-x-4 pt-4">
            <button type="button" onClick={onClose} className="py-2 px-4 bg-gray-600 hover:bg-gray-500 text-white font-semibold rounded-lg transition-colors">Cancel</button>
            <button type="submit" className="py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors">Add Device</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddDeviceModal;