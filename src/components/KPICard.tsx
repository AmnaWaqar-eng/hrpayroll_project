import { LucideIcon } from 'lucide-react';

interface KPICardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: {
    value: string;
    positive: boolean;
  };
  color?: 'blue' | 'green' | 'orange' | 'red' | 'purple';
}

export function KPICard({ title, value, icon: Icon, trend, color = 'blue' }: KPICardProps) {
  const colorGradients = {
    blue: 'linear-gradient(138.814deg, rgb(43, 127, 255) 0%, rgb(0, 187, 167) 100%)',
    green: 'linear-gradient(138.814deg, rgb(16, 185, 129) 0%, rgb(5, 150, 105) 100%)',
    orange: 'linear-gradient(138.814deg, rgb(245, 158, 11) 0%, rgb(217, 119, 6) 100%)',
    red: 'linear-gradient(138.814deg, rgb(239, 68, 68) 0%, rgb(220, 38, 38) 100%)',
    purple: 'linear-gradient(138.814deg, rgb(139, 92, 246) 0%, rgb(109, 40, 217) 100%)'
  };

  return (
    <div className="bg-white rounded-[14px] border border-[rgba(0,0,0,0.1)] p-6 hover:shadow-2xl transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-xs leading-3 text-[#62748e] mb-2">{title}</p>
          <p className="text-2xl leading-8 text-[#0f172b] font-medium mb-2">{value}</p>
          {trend && (
            <div className={`inline-flex items-center gap-1 text-sm font-medium ${trend.positive ? 'text-[#10B981]' : 'text-[#EF4444]'}`}>
              <span>{trend.positive ? '↑' : '↓'}</span>
              <span>{trend.value}</span>
            </div>
          )}
        </div>
        <div 
          className="w-12 h-12 rounded-2xl flex items-center justify-center"
          style={{ background: colorGradients[color] }}
        >
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </div>
  );
}
