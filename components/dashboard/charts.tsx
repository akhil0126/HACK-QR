'use client';

import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { Card } from '@/components/ui/card';
import { ScanDataPoint, ParticipantDataPoint } from '@/lib/types';

interface ChartsProps {
  scanData: ScanDataPoint[];
  participantData: ParticipantDataPoint[];
}

export function Charts({ scanData, participantData }: ChartsProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {/* Line Chart */}
      <Card className="p-6">
        <h3 className="font-semibold mb-4">Scans per Hour</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={scanData}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="time" stroke="var(--muted-foreground)" />
            <YAxis stroke="var(--muted-foreground)" />
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--card)',
                border: `1px solid var(--border)`,
              }}
              labelStyle={{ color: 'var(--foreground)' }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="scans"
              stroke="var(--chart-1)"
              dot={{ fill: 'var(--chart-1)', r: 4 }}
              activeDot={{ r: 6 }}
              strokeWidth={2}
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* Bar Chart */}
      <Card className="p-6">
        <h3 className="font-semibold mb-4">Participants per Event</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={participantData}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis
              dataKey="eventName"
              stroke="var(--muted-foreground)"
              angle={-45}
              textAnchor="end"
              height={80}
            />
            <YAxis stroke="var(--muted-foreground)" />
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--card)',
                border: `1px solid var(--border)`,
              }}
              labelStyle={{ color: 'var(--foreground)' }}
            />
            <Legend />
            <Bar
              dataKey="participants"
              fill="var(--chart-2)"
              radius={[8, 8, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
}
