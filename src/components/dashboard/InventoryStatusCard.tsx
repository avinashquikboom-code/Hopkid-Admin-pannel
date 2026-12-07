import React from 'react';
import { useNavigate } from 'react-router-dom';
import { HopkidIcon } from '../common/HopkidIcon';
import type { InventoryItem, StockStatus } from '../../types/dashboard';

interface InventoryStatusCardProps {
  items: InventoryItem[];
  loading?: boolean;
}

const STOCK_BADGE: Record<StockStatus, string> = {
  'In Stock': 'bg-[#E7F8EA] text-[#15803D]',
  'Low Stock': 'bg-[#F1F3CD] text-[#B45309]',
  'Out of Stock': 'bg-[#FFE4D4] text-[#A7144C]',
};

export const InventoryStatusCard: React.FC<InventoryStatusCardProps> = ({
  items,
  loading,
}) => {
  const navigate = useNavigate();

  return (
    <section className="flex h-full flex-col rounded-2xl border border-[#EBEBEB] bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-[17px] font-bold text-[#242424]">Inventory Status</h2>
        <button
          type="button"
          onClick={() => navigate('/inventory')}
          className="inline-flex items-center gap-1 rounded-lg bg-[#EBF7F4] px-3 py-1.5 text-xs font-bold text-[#3BA38B] transition-colors hover:bg-[#D7EFE9]"
        >
          View All
          <HopkidIcon name="arrowUpRight" className="h-3.5 w-3.5" />
        </button>
      </div>

      {loading ? (
        <div className="h-[200px] animate-pulse rounded-xl bg-[#F7F7F7]" />
      ) : items.length === 0 ? (
        <div className="flex h-[200px] items-center justify-center rounded-xl bg-[#F7F7F7] text-sm text-[#545454]">
          No inventory items to display.
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <div
              key={item.id}
              onClick={() => navigate('/inventory')}
              className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-[#EBEBEB]/70 bg-[#F7F7F7]/60 p-3 transition-all hover:border-[#3AA08B]/40 hover:bg-[#EBF7F4]/40"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-[#3BA38B] shadow-2xs ${item.colorSwatch}`}
                >
                  <HopkidIcon name={item.iconName} className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-[13.5px] font-bold text-[#242424]">
                    {item.name}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#545454]">
                    SKU: <span className="font-semibold text-[#242424]">{item.sku}</span>
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-3">
                <span
                  className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold ${STOCK_BADGE[item.status]}`}
                >
                  {item.status}
                </span>
                <div className="w-10 text-right">
                  <p className="text-sm font-extrabold text-[#242424]">
                    {item.quantity}
                  </p>
                  <p className="text-[10px] font-medium text-[#545454]">qty</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
