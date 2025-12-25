"use client";

import { useState } from "react";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { AddStockPayload } from "@/lib/types";
import Select from "@/components/ui/Select";
import { SECTORS } from "@/lib/constants/sectors";

type Props = {
  open: boolean;
  onClose: () => void;
  onAddStock: (payload: AddStockPayload) => Promise<void>;
  loading: boolean;
};


export default function AddStock({ open, onClose, onAddStock, loading }: Props) {
  const [form, setForm] = useState({
    symbol: "",
    purchasePrice: "",
    qty: "",
    sector: "",
  });

  if (!open) return null;

  const update = (field: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();

    await onAddStock({
      symbol: form.symbol.toUpperCase(),
      purchasePrice: Number(form.purchasePrice),
      qty: Number(form.qty),
      exchange: "NSE",
      sector: form.sector,
    });

    setForm({ symbol: "", purchasePrice: "", qty: "", sector: "" });
    
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4">
      <div className="bg-white rounded-lg max-w-md shadow-lg border">
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b border-blue-300 bg-blue-100">
          <h2 className="font-bold text-lg text-black">Add New Stock</h2>
          <button onClick={onClose} className="text-xl text-black">✕</button>
        </div>

        {/* Form */}
        <form onSubmit={submit} className="p-4 space-y-4">
          <Input
            placeholder="Stock Symbol ( RELIANCE)"
            value={form.symbol}
            required
            onChange={(v) => update("symbol", v)}
          />

          <Select
            placeholder="Select Sector"
            value={form.sector}
            required
            options={SECTORS}
            onChange={(v) => update("sector", v)}
          />


          <div className="flex gap-3">
            <Input
              placeholder="Purchase Price"
              type="number"
              min="0"
              step="0.01"
              value={form.purchasePrice}
              required
              onChange={(v) => update("purchasePrice", v)}
            />

            <Input
              placeholder="Quantity"
              type="number"
              min="1"
              value={form.qty}
              required
              onChange={(v) => update("qty", v)}
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button onClick={onClose} disabled={loading}>
  Cancel
</Button>

<Button type="submit" variant="primary" loading={loading}>
  Add Stock
</Button>

          </div>
        </form>
      </div>
    </div>
  );
}
