import type { Invoice } from "../types/invoice";
import StatusBadge from "./StatusBadge";
import { Link } from "react-router-dom";

export default function InvoiceCard({ id, paymentDue, clientName, total, status }: Invoice) {
    return (
        <Link to={`/invoice/${id}`} className="block">
            <div className="bg-white dark:bg-[#1e2139] flex p-6 rounded-lg items-center justify-between mb-4 cursor-pointer hover:border hover:border-[#7c5dfa] border border-transparent transition-all shadow-sm">

                <div className="flex flex-row items-center gap-6">
                    <span className="font-bold text-[#0c0e16] dark:text-white text-[12px] uppercase">
                        <span className="text-[#7e88c3]">#</span>{id}
                    </span>

                    <span className="text-[#888eb0] dark:text-[#dfe3fa] text-[12px]">Due {paymentDue}</span>
                    <span className="text-[#888eb0] dark:text-[#dfe3fa] text-[12px]">{clientName}</span>
                </div>

                <div className="flex items-center gap-8">
                    <span className="font-bold text-[#0c0e16] dark:text-white text-[16px]">
                        £{total.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </span>

                    <StatusBadge status={status} />

                    <svg width="7" height="10" xmlns="http://www.w3.org/2000/svg">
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
        </Link>
    );
}