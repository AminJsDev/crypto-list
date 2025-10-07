import axios from "axios";

export async function fetchListing(start: number, limit: number) {
  const res = await axios.get(
    `/api/coin-listing?start=${start}&limit=${limit}`
  );
  return res.data;
}
