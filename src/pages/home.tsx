import { useState } from "react";
import InvoiceCard from "../components/InvoiceCard";
import Filter from "../components/Filter";
import type { Invoice, InvoiceStatus } from "../types/invoice";
import EmptyInvoice from "../components/EmptyInvoice";
import InvoiceForm from "./InvoiceForm";

interface Props {
    invoices: Invoice[];
    addInvoice: (inv: Invoice) => void;
}
export default function Home({ invoices, addInvoice }: Props) {
    const [filterInvoices, setFilterInvoices] = useState<InvoiceStatus[]>([]);
    const filteredInvoices = invoices.filter(invoice =>
        filterInvoices.length === 0 ? true : filterInvoices.includes(invoice.status)
    );
    const hasinvoices = filteredInvoices.length > 0;
    const [isFormOpen, setIsFormOpen] = useState(false);

    const handleNewInvoiceClick = () => {
        setIsFormOpen(true);
    }

    return (
        <div className="flex bg-[#f8f8fb] dark:bg-[#141625] min-h-screen transition-colors duration-300">

            <main className="flex-1 pl-[103px] flex justify-center py-16 px-12 md:px-20 lg:px-32">

                <div className="w-full max-w-[730px]">
                    <div className="flex justify-between items-center mb-14">
                        <div>
                            <h1 className="text-[32px] font-bold text-[#0c0e16] dark:text-white tracking-[-1px]">
                                Invoices
                            </h1>

                            <p className="text-[#888eb0] dark:text-[#dfe3fa] text-[12px] font-medium mt-2">
                                {filteredInvoices.length === 0 && invoices.length === 0
                                    ? "No invoices"
                                    : `There are ${filteredInvoices.length} total ${filteredInvoices.length === 1 ? 'invoice' : 'invoices'}`
                                }
                            </p>
                        </div>

                        <div className="flex items-center gap-5 md:gap-10">
                            <Filter
                                activeFilters={filterInvoices}
                                setActiveFilters={setFilterInvoices}
                            />

                            <button onClick={handleNewInvoiceClick} className="bg-[#7c5dfa] p-2 pr-6 rounded-full flex items-center gap-4 text-white font-bold text-[12px] cursor-pointer hover:bg-[#9277ff]">
                                <div className="bg-white w-8 h-8 rounded-full flex items-center justify-center">
                                    <svg width="11" height="11" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M6.313 10.023v-3.71h3.71v-2.58h-3.71V.023h-2.58v3.71H.023v2.58h3.71v3.71z" fill="#7C5DFA" />
                                    </svg>
                                </div>
                                <span>New Invoice</span>
                            </button>

                            {isFormOpen && (
                                <div className="fixed inset-0 z-40 flex">
                                    <div
                                        className="fixed left-20 md:left-[103px] right-0 top-0 bottom-0 bg-black/50 backdrop-blur-sm"
                                        onClick={() => setIsFormOpen(false)}
                                    />

                                    <div className="relative bg-white dark:bg-[#141625] w-full max-w-[616px] h-full overflow-y-auto animate-slide-in shadow-2xl ml-20 md:ml-[103px] rounded-r-[20px]">
                                        <InvoiceForm
                                            onClose={() => setIsFormOpen(false)}
                                            onSubmit={addInvoice}
                                        />
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {hasinvoices ? (
                        <div className="flex flex-col gap-4">
                            {filteredInvoices.map((invoice) => (
                                <InvoiceCard key={invoice.id} {...invoice} />
                            ))}
                        </div>
                    ) : (
                        <EmptyInvoice />
                    )}
                </div>
            </main>
        </div>
    );
}

