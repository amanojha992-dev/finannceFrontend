/* =======================================================
   🔹 Add Stock (POST /api/stocks)
   ======================================================= */

export type AddStockPayload = {
  symbol: string;
  purchasePrice: number;
  qty: number;
  exchange: "NSE" | "BSE";
  sector: string;
};

export type AddStockResponse = {
  success: boolean;
  data: {
    _id: string;
    symbol: string;
    purchasePrice: number;
    qty: number;
    exchange: string;
    sector: string;
    createdAt: string;
    updatedAt: string;
    __v: number;
  };
};

/* =======================================================
   🔹 Portfolio Item (GET /api/portfolio)
   ======================================================= */

export type PortfolioStock = {
  _id: string;
  symbol: string;
  purchasePrice: number;
  qty: number;
  exchange: string;
  sector: string;

  // market data
  cmp: number;
  pe: number | null;
  eps: number | null;

  // calculated values
  investment: number;
  presentValue: number;
  gainLoss: number;
  portfolioPercent: number;

  createdAt: string;
  updatedAt: string;
  __v: number;
};

/* =======================================================
   🔹 Portfolio API Response
   ======================================================= */

export type PortfolioResponse = PortfolioStock[];

/* =======================================================
   🔹 Reusable Function Types
   ======================================================= */

export type AddStockFn = (payload: AddStockPayload) => Promise<boolean>;
