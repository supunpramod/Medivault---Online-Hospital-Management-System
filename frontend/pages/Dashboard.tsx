
import React from 'react';
import { UserRole, User } from '../types';
import { MOCK_REPORTS, MOCK_APPOINTMENTS } from '../constants';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface DashboardProps {
  user: User;
}

const Dashboard: React.FC<DashboardProps> = ({ user }) => {
  const chartData = [
    { name: 'Jan', value: 400 },
    { name: 'Feb', value: 300 },
    { name: 'Mar', value: 600 },
    { name: 'Apr', value: 800 },
    { name: 'May', value: 500 },
    { name: 'Jun', value: 900 },
  ];

  const renderPatientDashboard = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 text-xl">📄</div>
            <span className="text-green-500 text-sm font-semibold">+2 New</span>
          </div>
          <h3 className="text-slate-500 text-sm font-medium">Recent Reports</h3>
          <p className="text-2xl font-bold text-slate-900">{MOCK_REPORTS.length}</p>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-100 rounded-2xl flex items-center justify-center text-purple-600 text-xl">📅</div>
          </div>
          <h3 className="text-slate-500 text-sm font-medium">Upcoming Appointments</h3>
          <p className="text-2xl font-bold text-slate-900">{MOCK_APPOINTMENTS.length}</p>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center text-orange-600 text-xl">💉</div>
          </div>
          <h3 className="text-slate-500 text-sm font-medium">Blood Group</h3>
          <p className="text-2xl font-bold text-slate-900">{user.bloodGroup || 'Not Specified'}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Health Trends</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip />
                <Area type="monotone" dataKey="value" stroke="#3b82f6" fillOpacity={1} fill="url(#colorValue)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-slate-900">Recent Reports</h3>
            <button className="text-blue-600 text-sm font-semibold hover:underline">View All</button>
          </div>
          <div className="space-y-4">
            {MOCK_REPORTS.map(report => (
              <div key={report.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">📄</div>
                  <div>
                    <p className="font-semibold text-slate-900">{report.testType}</p>
                    <p className="text-xs text-slate-500">{report.date} • {report.doctorName}</p>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  report.status === 'Ready' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                }`}>
                  {report.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderAdminDashboard = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Patients', value: '1,240', delta: '+12%', icon: '👥', color: 'blue' },
          { label: 'Total Doctors', value: '48', delta: '+2', icon: '🩺', color: 'green' },
          { label: 'Reports Issued', value: '3,842', delta: '+24%', icon: '📄', color: 'purple' },
          { label: 'Active Appointments', value: '156', delta: '-5%', icon: '📅', color: 'orange' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 bg-${stat.color}-50 rounded-2xl flex items-center justify-center text-2xl`}>{stat.icon}</div>
              <span className={`text-${stat.delta.startsWith('+') ? 'green' : 'red'}-500 text-sm font-semibold`}>{stat.delta}</span>
            </div>
            <h3 className="text-slate-500 text-sm font-medium">{stat.label}</h3>
            <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
          </div>
        ))}
      </div>
      <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm h-96 flex items-center justify-center text-slate-400">
        <p>Interactive Hospital System Analytics Coming Soon</p>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900">Hello, {user && <div>{user.name}</div>} 👋</h2>
        <p className="text-slate-500">Welcome to your health command center.</p>
      </div>

      {/* {user.role === UserRole.PATIENT && renderPatientDashboard()}
      {(user.role === UserRole.ADMIN || user.role === UserRole.DOCTOR) && renderAdminDashboard()} */}
      {user?.role === UserRole.PATIENT && renderPatientDashboard()}
{(user?.role === UserRole.ADMIN || user?.role === UserRole.DOCTOR) && renderAdminDashboard()}
    </div>
  );
};

export default Dashboard;
