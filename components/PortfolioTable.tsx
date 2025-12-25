"use client";

import { useState } from "react";
import { PortfolioStock } from "@/lib/types";

/* ---------- Props ---------- */
type Props = {
  portfolio: PortfolioStock[];
  onDelete: (id: string) => void;
};

/* ---------- Columns that can be sorted ---------- */
type SortKey =
  | "purchasePrice"
  | "qty"
  | "investment"
  | "portfolioPercent"
  | "cmp"
  | "presentValue"
  | "gainLoss"
  | "pe"
  | "eps";

export default function PortfolioTable({ portfolio, onDelete }: Props) {

  /* ---------- Sorting State ---------- */
  const [sortKey, setSortKey] = useState<SortKey | null>(null);
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");


  /* ---------- Handle Header Click ---------- */
  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      // same column → reverse order
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      // new column → start ascending
      setSortKey(key);
      setSortOrder("asc");
    }
  };

  /* ---------- Group Stocks by Sector ---------- */
  const sectors: Record<string, PortfolioStock[]> = {};

  portfolio.forEach((stock) => {
    if (!sectors[stock.sector]) {
      sectors[stock.sector] = [];
    }
    sectors[stock.sector].push(stock);
  });

  /* ---------- Sort Stocks ---------- */
  const getSortedStocks = (stocks: PortfolioStock[]) => {
    if (!sortKey) return stocks;

    return [...stocks].sort((a, b) => {
      const aValue = a[sortKey] ?? 0;
      const bValue = b[sortKey] ?? 0;

      return sortOrder === "asc"
        ? aValue - bValue
        : bValue - aValue;
    });
  };

  /* ---------- Arrow for Sorted Column ---------- */
  const getSortArrow = (key: SortKey) => {
    if (sortKey !== key) return "";
    return sortOrder === "asc" ? " ▲" : " ▼";
  };

  return (
    <div className="space-y-10">
      {Object.entries(sectors).map(([sector, stocks]) => {
        /* ---------- Sector Summary ---------- */
        const totalInvestment = stocks.reduce(
          (sum, s) => sum + s.investment,
          0
        );

        const totalPresentValue = stocks.reduce(
          (sum, s) => sum + s.presentValue,
          0
        );

        const totalGainLoss =
          totalPresentValue - totalInvestment;

        const sortedStocks = getSortedStocks(stocks);

        return (
          <div key={sector}>
            {/* ---------- Sector Header ---------- */}
            <div className="mb-2">
              <h2 className="text-lg font-semibold">{sector}</h2>
              <p className="text-sm text-gray-600">
                Investment: ₹{totalInvestment.toFixed(2)} |{" "}
                Present Value: ₹{totalPresentValue.toFixed(2)} |{" "}
                <span
                  className={
                    totalGainLoss >= 0
                      ? "text-green-600"
                      : "text-red-600"
                  }
                >
                  {totalGainLoss >= 0 ? "▲" : "▼"} ₹
                  {Math.abs(totalGainLoss).toFixed(2)}
                </span>
              </p>
            </div>

            {/* ---------- Table ---------- */}
            <div className="overflow-x-auto">
              <table className="w-full border text-sm">
                <thead className="bg-blue-900 text-white sticky top-0 z-10">
                  <tr>
                    <th className="p-2 text-center">Action</th>

                    <th className="p-2 text-left">Stock</th>

                    <th onClick={() => handleSort("purchasePrice")}
                      className="p-2 cursor-pointer">
                      Purchase{getSortArrow("purchasePrice")}
                    </th>

                    <th onClick={() => handleSort("qty")}
                      className="p-2 cursor-pointer">
                      Qty{getSortArrow("qty")}
                    </th>

                    <th onClick={() => handleSort("investment")}
                      className="p-2 cursor-pointer">
                      Investment{getSortArrow("investment")}
                    </th>

                    <th onClick={() => handleSort("portfolioPercent")}
                      className="p-2 cursor-pointer">
                      Portfolio %{getSortArrow("portfolioPercent")}
                    </th>

                    <th className="p-2">Exch</th>

                    <th onClick={() => handleSort("cmp")}
                      className="p-2 cursor-pointer">
                      CMP{getSortArrow("cmp")}
                    </th>

                    <th onClick={() => handleSort("presentValue")}
                      className="p-2 cursor-pointer">
                      Present Value{getSortArrow("presentValue")}
                    </th>

                    <th onClick={() => handleSort("gainLoss")}
                      className="p-2 cursor-pointer">
                      Gain / Loss{getSortArrow("gainLoss")}
                    </th>

                    <th onClick={() => handleSort("pe")}
                      className="p-2 cursor-pointer">
                      P/E{getSortArrow("pe")}
                    </th>

                    <th onClick={() => handleSort("eps")}
                      className="p-2 cursor-pointer">
                      EPS{getSortArrow("eps")}
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {sortedStocks.map((stock) => {
                    const profit = stock.gainLoss >= 0;

                    return (
                      <tr key={stock._id}
                        className="border-b hover:bg-gray-500">
                        <td className="p-2 text-center">
                          <button
                            onClick={() => onDelete(stock._id)}
                            className="text-red-600 hover:underline"
                          >
                            Delete
                          </button>
                        </td>

                        <td className="p-2">{stock.symbol}</td>
                        <td className="p-2 text-center">
                          ₹{stock.purchasePrice}
                        </td>
                        <td className="p-2 text-center">{stock.qty}</td>
                        <td className="p-2 text-center">
                          ₹{stock.investment}
                        </td>
                        <td className="p-2 text-center">
                          {stock.portfolioPercent.toFixed(2)}%
                        </td>
                        <td className="p-2 text-center">
                          {stock.exchange}
                        </td>
                        <td className="p-2 text-center">
                          ₹{stock.cmp}
                        </td>
                        <td className="p-2 text-center">
                          ₹{stock.presentValue}
                        </td>
                        <td
                          className={`p-2 text-center font-semibold ${profit
                              ? "text-green-600"
                              : "text-red-600"
                            }`}
                        >
                          {profit ? "▲" : "▼"} ₹
                          {Math.abs(stock.gainLoss)}
                        </td>
                        <td className="p-2 text-center">
                          {stock.pe ?? "-"}
                        </td>
                        <td className="p-2 text-center ">
                          {stock.eps ?? "-"}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        );
      })}
    </div>
  );
}
