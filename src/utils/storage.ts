import type { Invoice } from "../types/invoice";

const STORAGE_KEY = "invoices";

export function saveToStorage(invoices: Invoice[]) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(invoices));
}

export function getInvoices(): Invoice[] {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
}
export const generateId = () => {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const nums = "0123456789";
  let id = "";
  for (let i = 0; i < 2; i++) id += chars.charAt(Math.floor(Math.random() * chars.length));
  for (let i = 0; i < 4; i++) id += nums.charAt(Math.floor(Math.random() * nums.length));
  return id;
};