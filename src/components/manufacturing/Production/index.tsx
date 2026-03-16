import { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { Play, Pause, AlertTriangle, Settings, RefreshCw } from 'lucide-react';
import { DashboardCard } from '../../dashboard/DashboardCard';

const productionLines = [
  {
    id: 1,
    name: 'Line A',
    status: 'Running',
    efficiency: 98,
    currentBatch: 'Product X-123',
    targetOutput: 1000,
    currentOutput: 750,
    startTime: '08:00 AM',
    estimatedCompletion: '04:00 PM'
  },
  {
    id: 2,
    name: 'Line B',
    status: 'Running',
    efficiency: 95,
    currentBatch: 'Product Y-456',
    targetOutput: 800,
    currentOutput: 500,
    startTime: '08:30 AM',
    estimatedCompletion: '03:30 PM'
  },
  {
    id: 3,
    name: 'Line C',
    status: 'Maintenance',
    efficiency: 0,
    currentBatch: '-',
    targetOutput: 0,
    currentOutput: 0,
    startTime: '-',
    estimatedCompletion: '-'
  }
];

const hourlyOutput = [
  { hour: '08:00', lineA: 120, lineB: 100, lineC: 0 },
  { hour: '09:00', lineA: 125, lineB: 105, lineC: 0 },
  { hour: '10:00', lineA: 118, lineB: 98, lineC: 0 },
  { hour: '11:00', lineA: 122, lineB: 102, lineC: 0 },
  { hour: '12:00', lineA: 115, lineB: 95, lineC: 0 },
  { hour: '13:00', lineA: 128, lineB: 108, lineC: 0 },
];

export function Production() {
  const [selectedLine, setSelectedLine] = useState(null);

  return (
    <div className="space-y-6">
      {/* Production Line Status */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {productionLines.map((line) => (
          <div key={line.id} className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-gray-900">{line.name}</h3>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                line.status === 'Running'
                  ? 'bg-green-100 text-green-800'
                  : 'bg-yellow-100 text-yellow-800'
              }`}>
                {line.status}
              </span>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Efficiency</span>
                <span className="text-sm font-medium">{line.efficiency}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Current Batch</span>
                <span className="text-sm font-medium">{line.currentBatch}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Progress</span>
                <span className="text-sm font-medium">
                  {line.currentOutput}/{line.targetOutput}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div
                  className="bg-primary-600 h-2.5 rounded-full"
                  style={{ width: `${(line.currentOutput / line.targetOutput) * 100}%` }}
                ></div>
              </div>
              <div className="flex justify-between text-xs text-gray-500">
                <span>{line.startTime}</span>
                <span>{line.estimatedCompletion}</span>
              </div>
            </div>
            <div className="mt-4 flex justify-end space-x-2">
              {line.status === 'Running' ? (
                <button className="p-2 text-gray-400 hover:text-gray-500">
                  <Pause className="h-5 w-5" />
                </button>
              ) : (
                <button className="p-2 text-gray-400 hover:text-gray-500">
                  <Play className="h-5 w-5" />
                </button>
              )}
              <button className="p-2 text-gray-400 hover:text-gray-500">
                <Settings className="h-5 w-5" />
              </button>
              <button className="p-2 text-gray-400 hover:text-gray-500">
                <RefreshCw className="h-5 w-5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Production Output Chart */}
      <DashboardCard title="Hourly Production Output">
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={hourlyOutput}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="hour" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="lineA" name="Line A" fill="#0088FE" />
              <Bar dataKey="lineB" name="Line B" fill="#00C49F" />
              <Bar dataKey="lineC" name="Line C" fill="#FFBB28" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </DashboardCard>

      {/* Production Alerts */}
      <DashboardCard title="Production Alerts">
        <div className="space-y-4">
          <div className="flex items-start p-4 bg-yellow-50 rounded-lg">
            <AlertTriangle className="h-5 w-5 text-yellow-400" />
            <div className="ml-3">
              <h3 className="text-sm font-medium text-yellow-800">Quality Check Warning</h3>
              <div className="mt-2 text-sm text-yellow-700">
                <p>Line B - Station 4 showing increased defect rate</p>
              </div>
            </div>
          </div>
          <div className="flex items-start p-4 bg-red-50 rounded-lg">
            <AlertTriangle className="h-5 w-5 text-red-400" />
            <div className="ml-3">
              <h3 className="text-sm font-medium text-red-800">Maintenance Required</h3>
              <div className="mt-2 text-sm text-red-700">
                <p>Line C - Scheduled maintenance overdue by 2 hours</p>
              </div>
            </div>
          </div>
        </div>
      </DashboardCard>

      {/* Production Schedule */}
      <DashboardCard title="Upcoming Production Schedule">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr>
                <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Time Slot
                </th>
                <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Product
                </th>
                <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Line
                </th>
                <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Quantity
                </th>
                <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  14:00 - 16:00
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  Product Z-789
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  Line A
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  500 units
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                    Scheduled
                  </span>
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  16:00 - 18:00
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  Product X-123
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  Line B
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  300 units
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">
                    Pending
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </DashboardCard>
    </div>
  );
}