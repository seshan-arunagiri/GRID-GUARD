
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { CurrentDataPoint } from '../types';

interface CurrentChartProps {
  data: CurrentDataPoint[];
}

const CurrentChart: React.FC<CurrentChartProps> = ({ data }) => {
  return (
    <div className="bg-gray-800 p-4 rounded-lg h-64 md:h-80 w-full">
       <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{ top: 5, right: 20, left: -10, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
          <XAxis dataKey="time" tick={{ fill: '#A0AEC0' }} tickFormatter={(time) => new Date(time).toLocaleTimeString()} hide={true} />
          <YAxis
            tick={{ fill: '#A0AEC0' }}
            label={{ value: 'Amperes (A)', angle: -90, position: 'insideLeft', fill: '#A0AEC0', dx: -5 }}
          />
          <Tooltip
            contentStyle={{ backgroundColor: '#1E1E1E', border: '1px solid #2C2C2C' }}
            labelFormatter={(time) => new Date(time).toLocaleTimeString()}
          />
          <Legend wrapperStyle={{ color: '#A0AEC0' }} />
          <Line type="monotone" dataKey="current" stroke="#38BDF8" strokeWidth={2} dot={false} isAnimationActive={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CurrentChart;
