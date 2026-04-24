import type { Invoice } from "../types/invoice";
import StatusBadge from "./StatusBadge";
import { Link } from "react-router-dom";

export default function InvoiceCard({ id, paymentDue, clientName, total, status }: Invoice) {
    return (
        <Link to={`/invoice/${id}`} className="block group">
            <div className="bg-white dark:bg-[#1e2139] grid grid-cols-2 md:flex p-6 rounded-lg items-center justify-between mb-4 cursor-pointer border border-transparent hover:border-[#7c5dfa] transition-all shadow-sm active:scale-[0.98]">
                
                {/* ID and Client (Mobile Top / Desktop Left) */}
                <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-6">
                    <span className="font-bold text-[#0c0e16] dark:text-white text-[12px] uppercase">
                        <span className="text-[#7e88c3]">#</span>{id}
                    </span>
                    <span className="text-[#888eb0] dark:text-[#dfe3fa] text-[12px] md:hidden">Due {paymentDue}</span>
                    <span className="text-[#888eb0] dark:text-[#dfe3fa] text-[12px] md:inline-block">{clientName}</span>
                </div>

                {/* Amount and Status (Mobile Bottom / Desktop Right) */}
                <div className="flex flex-col md:flex-row items-end md:items-center gap-2 md:gap-8 justify-self-end">
                    <div className="flex flex-col md:items-end">
                        <span className="hidden md:block text-[#888eb0] dark:text-[#dfe3fa] text-[12px] mb-1">Due {paymentDue}</span>
                        <span className="font-bold text-[#0c0e16] dark:text-white text-[16px]">
                            £{total.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                        </span>
                    </div>

                    <div className="flex items-center gap-4">
                        <StatusBadge status={status} />
                        <svg className="hidden md:block" width="7" height="10" xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M1 1l4 4-4 4"
                                stroke="#7C5DFA"
                                strokeWidth="2"
                                fill="none"
                                fillRule="evenodd"
                            />
                        </svg>
                    </div>
                </div>
            </div>
        </Link>
    );
}