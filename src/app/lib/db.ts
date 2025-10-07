import Dexie from 'dexie';

export interface Coin {
  id: number;       
  rank: number;
  name: string;
  symbol: string;
  priceUsd?: number;
  marketCap?: number;
  lastUpdated: number; 
  raw?: any;
}

const db = new Dexie('CryptoDB');
db.version(1).stores({
  coins: 'id,rank,symbol,lastUpdated',
  meta: '&key,value' 
});

export default db;
