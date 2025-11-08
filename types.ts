export type FiatCurrency = "USD" | "EUR" | "GBP";
export type CryptoCurrency = "BTC" | "ETH" | "USDT";
export type Currency = FiatCurrency | CryptoCurrency;

export type CryptoNetwork = "Bitcoin" | "Ethereum" | "Polygon" | "Tron";

export type Recipient = {
  id: string;
  name: string;
  type: "fiat" | "crypto";
  details: {
    // fiat
    iban?: string;
    swift?: string;
    // crypto
    address?: string;
    network?: CryptoNetwork;
  };
};

export type TransactionStatus = "processing" | "completed" | "failed";

export type Transaction = {
  id: string;
  kind: "fiat" | "crypto";
  amount: number;
  currency: Currency;
  fee: number;
  to: string; // recipient name or address ref
  reference?: string;
  network?: CryptoNetwork;
  createdAt: string; // ISO
  status: TransactionStatus;
};
