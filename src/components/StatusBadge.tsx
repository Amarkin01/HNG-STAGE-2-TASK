import type { InvoiceStatus } from "../types/invoice";


export default function StatusBadge({ status }: { status: InvoiceStatus }) {
    const statusStyles = {
        paid: {
            bg: "bg-[#33d69f]/[0.06]", // 6% opacity background
            text: "text-[#33d69f]",
            dot: "bg-[#33d69f]",
        },
        pending: {
            bg: "bg-[#ff8f00]/[0.06]",
            text: "text-[#ff8f00]",
            dot: "bg-[#ff8f00]",
        },
        draft: {
            bg: "bg-[#373b53]/[0.06]",
            text: "text-[#373b53]",
            dot: "bg-[#373b53]",
        },
    };

    const currentStyle = statusStyles[status];

    return (
        <div className={`w-26 p-3 rounded-md flex items-center justify-center gap-2 font-bold text-[12px] capitalize ${currentStyle.bg} ${currentStyle.text}`}>
            <div className={`w-2 h-2 rounded-full ${currentStyle.dot}`}></div>
            {status}
        </div>);
}