import { useState } from 'react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { Factory, TrendingUp, AlertCircle, Clock, CheckCircle } from 'lucide-react';
import { DashboardCard } from '../../dashboard/DashboardCard';

const productionData = [
  { month: 'Jan', planned: 1000, actual: 950 },
  { month: 'Feb', planned: 1200, actual: 1150 },
  { month: 'Mar', planned: 1400, actual: 1380 },
  { month: 'Apr', planned: 1300, actual: 1250 },
  { month: 'May', planned: 1500, actual: 1480 },
  { month: 'Jun', planned: 1600, actual: 1550 },
];

const qualityData = [
  { name: 'Pass', value: 85 },
  { name: 'Minor Issues', value: 10 },
  { name: 'Major Issues', value: 5 },
];

const COLORS = ['#00C49F', '#FFBB28', '#FF8042'];

export function ManufacturingOverview() {
  const [period, setPeriod] = useState('month');

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0 h-12 w-12 bg-primary-100 rounded-full flex items-center justify-center">
              <Factory className="h-6 w-6 text-primary-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Production Rate</p>
              <p className="text-2xl font-semibold text-gray-900">98.5%</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0 h-12 w-12 bg-secondary-100 rounded-full flex items-center justify-center">
              <TrendingUp className="h-6 w-6 text-secondary-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Efficiency</p>
              <p className="text-2xl font-semibold text-gray-900">92.3%</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0 h-12 w-12 bg-accent-100 rounded-full flex items-center justify-center">
              <AlertCircle className="h-6 w-6 text-accent-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Downtime</p>
              <p className="text-2xl font-semibold text-gray-900">2.5%</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0 h-12 w-12 bg-warning-100 rounded-full flex items-center justify-center">
              <Clock className="h-6 w-6 text-warning-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">On-Time Delivery</p>
              <p className="text-2xl font-semibold text-gray-900">96.8%</p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DashboardCard title="Production Performance">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={productionData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="planned"
                  name="Planned"
                  stroke="#0088FE"
                  strokeWidth={2}
                />
                <Line
                  type="monotone"
                  dataKey="actual"
                  name="Actual"
                  stroke="#00C49F"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </DashboardCard>

        <DashboardCard title="Quality Metrics">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={qualityData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}%`}
                >
                  {qualityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </DashboardCard>
      </div>

      {/* Production Status */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <DashboardCard title="Active Production Lines">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="h-3 w-3 rounded-full bg-green-500 mr-2"></div>
                <span className="text-sm font-medium">Line A</span>
              </div>
              <span className="text-sm text-gray-500">100% Capacity</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="h-3 w-3 rounded-full bg-green-500 mr-2"></div>
                <span className="text-sm font-medium">Line B</span>
              </div>
              <span className="text-sm text-gray-500">95% Capacity</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="h-3 w-3 rounded-full bg-yellow-500 mr-2"></div>
                <span className="text-sm font-medium">Line C</span>
              </div>
              <span className="text-sm text-gray-500">75% Capacity</span>
            </div>
          </div>
        </DashboardCard>

        <DashboardCard title="Recent Alerts">
          <div className="space-y-4">
            <div className="flex items-start">
              <AlertCircle className="h-5 w-5 text-warning-500 mt-0.5" />
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-900">Maintenance Required</p>
                <p className="text-xs text-gray-500">Line B - Station 3</p>
                <p className="text-xs text-gray-500">30 minutes ago</p>
              </div>
            </div>
            <div className="flex items-start">
              <AlertCircle className="h-5 w-5 text-error-500 mt-0.5" />
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-900">Quality Check Failed</p>
                <p className="text-xs text-gray-500">Line A - Quality Station</p>
                <p className="text-xs text-gray-500">1 hour ago</p>
              </div>
            </div>
          </div>
        </DashboardCard>

        <DashboardCard title="Upcoming Maintenance">
          <div className="space-y-4">
            <div className="flex items-start">
              <Clock className="h-5 w-5 text-gray-400 mt-0.5" />
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-900">Line A - Routine Check</p>
                <p className="text-xs text-gray-500">Scheduled for tomorrow</p>
              </div>
            </div>
            <div className="flex items-start">
              <Clock className="h-5 w-5 text-gray-400 mt-0.5" />
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-900">Line C - Major Service</p>
                <p className="text-xs text-gray-500">Scheduled for next week</p>
              </div>
            </div>
          </div>
        </DashboardCard>
      </div>
    </div>
  );
}