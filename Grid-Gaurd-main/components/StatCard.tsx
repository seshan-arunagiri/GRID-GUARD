
import React from 'react';

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  color?: string;
}

const StatCard: React.FC<StatCardProps> = ({ icon, label, value, color = 'text-gray-200' }) => {
  return (
    <div className="bg-gray-800 p-4 rounded-lg flex items-center space-x-4">
      <div className="text-blue-400">{icon}</div>
      <div>
        <p className="text-sm text-gray-400">{label}</p>
        <p className={`text-lg font-semibold ${color}`}>{value}</p>
      </div>
    </div>
  );
};

export default StatCard;
