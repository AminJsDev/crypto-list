// pages/api/coin-listing.ts
import type { NextApiRequest, NextApiResponse } from "next";
import axios from "axios";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const { start = "1", limit = "100" } = req.query;
  try {
    const url = `https://api.coinmarketcap.com/data-api/v3/cryptocurrency/listing?start=${start}&limit=${limit}&sortBy=rank&sortType=desc&convert=USD,BTC,ETH`;
    const r = await axios.get(url);
    res.status(200).json(r.data);
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
}
