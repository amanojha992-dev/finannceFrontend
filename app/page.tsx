"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { PortfolioStock, AddStockPayload } from "@/lib/types";
import PortfolioTable from "@/components/PortfolioTable";
import Spinner from "@/components/Spinner";
import AddStock from "@/components/AddStock";
import toast from "react-hot-toast";
import DeleteConfirmModal from "@/components/ui/DeleteConfirmModal";
import { useRef } from "react";

export default function Page() {
  const [portfolio, setPortfolio] = useState<PortfolioStock[]>([]);
  const [loading, setLoading] = useState(true);
  const [openAdd, setOpenAdd] = useState(false);
  const [adding, setAdding] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);
 
   const isFirstLoad = useRef(true);

  
 const fetchPortfolio = async () => {
  try {
    const res = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/portfolio`);
    setPortfolio(res.data);
  } catch (err: any) {
    if (isFirstLoad.current) {
      toast.error(
        err?.response?.data?.message || "Failed to load portfolio"
      );
    }
  } finally {
    setLoading(false);
    isFirstLoad.current = false;
  }
};


  
  const addStock = async (payload: AddStockPayload) => {
    try {
      setAdding(true);
      await axios.post(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/stocks`, payload);
      toast.success("Stock added successfully");
      setOpenAdd(false);
      await fetchPortfolio();
    } catch (err: any) {
      toast.error(err?.response?.data?.message || "Failed to add stock");
    } finally {
      setAdding(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleteId) return;

    try {
      setDeleting(true);
      await axios.delete(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/stocks/${deleteId}`);
      toast.success("Stock deleted successfully");
      setDeleteId(null);
      await fetchPortfolio();
    } catch (err: any) {
      toast.error(err?.response?.data?.message || "Failed to delete stock");
    } finally {
      setDeleting(false);
    }
  };


  useEffect(() => {

    fetchPortfolio();
    const interval = setInterval(fetchPortfolio, 15000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="p-6 max-w-7xl mx-auto">
     
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">
          Portfolio Manager
        </h1>

        <button
          onClick={() => setOpenAdd(true)}
          className="bg-black text-white px-4 py-2"
        >
          + Add Stock
        </button>
      </div>

      {loading ? (
        <Spinner />
      ) : (
        <PortfolioTable
          portfolio={portfolio}
          onDelete={(id) => setDeleteId(id)}
        />
      )}


      
      <AddStock
        open={openAdd}
        onClose={() => setOpenAdd(false)}
        onAddStock={addStock}
        loading={adding}
      />

      <DeleteConfirmModal
        open={!!deleteId}
        loading={deleting}
        onCancel={() => setDeleteId(null)}
        onConfirm={confirmDelete}
      />


    </main>
  );
}
