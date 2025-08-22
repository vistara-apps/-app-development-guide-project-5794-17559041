'use client';

interface TableData {
  id: string;
  name: string;
  status: string;
  amount?: number;
  value?: number;
  date: string;
  [key: string]: any;
}

interface DashboardTableProps {
  title: string;
  data: TableData[];
  columns: Array<{
    key: string;
    label: string;
    render?: (value: any, item: TableData) => React.ReactNode;
  }>;
  variant: 'icos' | 'stakes';
}

export function DashboardTable({ title, data, columns, variant }: DashboardTableProps) {
  const getStatusBadge = (status: string) => {
    const baseClasses = 'px-2 py-1 rounded-sm text-xs font-medium';
    switch (status.toLowerCase()) {
      case 'active':
        return `${baseClasses} bg-accent/20 text-accent`;
      case 'upcoming':
        return `${baseClasses} bg-primary/20 text-primary`;
      case 'completed':
        return `${baseClasses} bg-white/20 text-white/70`;
      case 'staked':
        return `${baseClasses} bg-green-400/20 text-green-400`;
      default:
        return `${baseClasses} bg-white/20 text-white/70`;
    }
  };
  
  return (
    <div className="card">
      <h2 className="text-heading text-text-primary mb-4">{title}</h2>
      
      {data.length === 0 ? (
        <div className="text-center py-8 text-text-secondary">
          <div className="text-4xl mb-2">📊</div>
          <p>No data available</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                {columns.map((column) => (
                  <th
                    key={column.key}
                    className="text-left py-3 px-2 text-text-secondary text-sm font-medium"
                  >
                    {column.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.map((item) => (
                <tr key={item.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  {columns.map((column) => (
                    <td key={column.key} className="py-3 px-2 text-text-primary text-sm">
                      {column.render ? (
                        column.render(item[column.key], item)
                      ) : column.key === 'status' ? (
                        <span className={getStatusBadge(item[column.key])}>
                          {item[column.key].toUpperCase()}
                        </span>
                      ) : (
                        item[column.key]
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
