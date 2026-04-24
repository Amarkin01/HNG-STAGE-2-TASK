import { ChevronLeft } from "lucide-react";
import StatusBadge from "../components/StatusBadge";
import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import InvoiceForm from "./InvoiceForm";
import type { Invoice } from "../types/invoice";
import DeleteModal from "../components/DeleteModal";


interface Props {
    invoices: Invoice[];
    updateInvoice: (inv: Invoice) => void;
    deleteInvoice: (id: string) => void;
}


export default function InvoiceDetails({ invoices, updateInvoice, deleteInvoice }: Props) {
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const { id } = useParams();
    const navigate = useNavigate();
    const invoice = invoices.find(inv => inv.id === id);
    const [isEditOpen, setIsEditOpen] = useState(false);

    const handleEditClick = () => {
        setIsEditOpen(true);
    }

    const handleDeleteClick = () => {
        if (invoice) {
            deleteInvoice(invoice.id);
            setIsDeleteModalOpen(false);
            navigate("/");
        }
    }

    const handleMarkAsPaid = () => {
        if (invoice) {
            const updated = { ...invoice, status: 'paid' as const };
            updateInvoice(updated);
        }
    };

    const handleEditSubmit = (updatedInvoice: Invoice) => {
        updateInvoice(updatedInvoice);
        setIsEditOpen(false);
    }


    if (!invoice) {
        return <div className="p-10 text-center font-bold">Invoice not found!</div>;
    }

    return (
        <div className="max-w-3xl mx-auto px-6 py-8 md:px-10 md:py-12 lg:py-16">

            {isDeleteModalOpen && (
                <DeleteModal invoiceId={invoice.id} onClose={() => setIsDeleteModalOpen(false)} onDelete={handleDeleteClick} />
            )}
            {isEditOpen && (
                <div className="fixed inset-0 z-40 flex">
                    <div
                        className="fixed left-20 md:left-[103px] right-0 top-0 bottom-0 bg-black/50 backdrop-blur-sm"
                        onClick={() => setIsEditOpen(false)}
                    />

                    <div className="relative bg-white dark:bg-[#141625] w-full max-w-[616px] h-full overflow-y-auto animate-slide-in shadow-2xl lg:ml-[103px] lg:rounded-r-[20px]">

                        <InvoiceForm
                            invoice={invoice}
                            onClose={() => setIsEditOpen(false)}
                            onSubmit={handleEditSubmit}
                        />
                    </div>
                </div>
            )}
            <button
                onClick={() => navigate(-1)}
                className="flex items-center gap-4 mb-8 font-bold text-[#0c0e16] hover:text-[#7e88c3] dark:text-white transition-colors cursor-pointer group active:translate-x-[-4px]"
            >
                <ChevronLeft className="text-[#7c5dfa] group-hover:text-[#7e88c3] transition-colors" strokeWidth={3} size={18} />
                Go Back
            </button>


            <div className="dark:bg-[#1e2139] flex justify-between items-center bg-white p-6 md:p-8 rounded-lg shadow-sm mb-6">
                <div className="flex items-center justify-between md:justify-start w-full md:w-auto gap-4">
                    <span className="text-[#858bb2] dark:text-[#dfe3fa] font-medium">Status</span>
                    <StatusBadge status={invoice.status} />
                </div>
                <div className="hidden md:flex gap-2">
                    <button onClick={handleEditClick} className="bg-[#f9fafe] dark:bg-[#252945] text-[#7e88c3] dark:text-[#dfe3fa] px-6 py-4 rounded-full font-bold cursor-pointer hover:bg-[#dfe3fa] transition-colors active:scale-95">Edit</button>
                    <button onClick={() => setIsDeleteModalOpen(true)} className="bg-[#ec5757] text-white px-6 py-4 rounded-full font-bold cursor-pointer hover:bg-[#ff9797] transition-colors active:scale-95">Delete</button>
                    {invoice.status !== 'paid' && (<button onClick={handleMarkAsPaid} className="bg-[#7c5dfa] text-white px-6 py-4 rounded-full font-bold cursor-pointer hover:bg-[#9277ff] transition-colors active:scale-95">Mark as Paid</button>)}
                </div>
            </div>

            <div className="bg-white dark:bg-[#1e2139] p-6 md:p-12 rounded-lg shadow-sm mb-14 md:mb-0 transition-colors">

                <div className="flex flex-col md:flex-row justify-between gap-8 mb-12 transition-colors">
                    <div>
                        <h1 className="text-xl font-bold dark:text-white transition-colors"><span className="text-[#7e88c3]">#</span>{invoice.id}</h1>
                        <p className="text-[#7e88c3] dark:text-[#dfe3fa]">{invoice.description}</p>
                    </div>
                    <div className="text-left md:text-right text-[#7e88c3] dark:text-[#dfe3fa] text-[11px] leading-relaxed">
                        <p>{invoice.senderAddress.street}</p>
                        <p>{invoice.senderAddress.city}</p>
                        <p>{invoice.senderAddress.postCode}</p>
                        <p>{invoice.senderAddress.country}</p>
                    </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mb-12">
                    <div className="flex flex-col gap-8">
                        <div>
                            <p className="text-[#7e88c3] dark:text-[#dfe3fa] text-[13px] mb-3">Invoice Date</p>
                            <p className="font-bold text-[15px] dark:text-white">{invoice.createdAt}</p>
                        </div>
                        <div>
                            <p className="text-[#7e88c3] dark:text-[#dfe3fa] text-[13px] mb-3">Payment Due</p>
                            <p className="font-bold text-[15px] dark:text-white">{invoice.paymentDue}</p>
                        </div>
                    </div>
                    <div className="flex flex-col gap-3">
                        <div>
                            <p className="text-[#7e88c3] dark:text-[#dfe3fa] text-[13px] mb-3">Bill to</p>
                            <p className="font-bold text-[15px] mb-2 dark:text-white">{invoice.clientName}</p>
                        </div>
                        <div className="text-[#7e88c3] dark:text-[#dfe3fa] text-[11px] leading-relaxed">
                            <p>{invoice.clientAddress.street}</p>
                            <p>{invoice.clientAddress.city}</p>
                            <p>{invoice.clientAddress.postCode}</p>
                            <p>{invoice.clientAddress.country}</p>
                        </div>
                    </div>
                    <div className="col-span-2 md:col-span-1">
                        <p className="text-[#7e88c3] dark:text-[#dfe3fa] text-[13px] mb-3">Sent To</p>
                        <p className="font-bold text-[15px] dark:text-white break-all">{invoice.clientEmail}</p>
                    </div>
                </div>


                <div className="bg-[#f9fafe] dark:bg-[#252945] rounded-t-lg overflow-hidden transition-colors">
                    <div className="hidden md:grid grid-cols-4 gap-4 p-8 text-[#7e88c3] dark:text-[#dfe3fa] text-[11px]">
                        <p>Item Name</p>
                        <p className="text-center">QTY.</p>
                        <p className="text-right">Price</p>
                        <p className="text-right">Total</p>
                    </div>
                    <div className="p-6 md:px-8 md:pb-8 flex flex-col gap-6 md:gap-8">
                        {invoice.items.map((item, index) => (
                            <div key={index} className="grid grid-cols-2 md:grid-cols-4 gap-4 items-center">
                                <div className="flex flex-col gap-2 md:block">
                                    <p className="font-bold text-[12px] text-[#0c0e16] dark:text-white transition-colors">{item.name}</p>
                                    <p className="md:hidden text-[#7e88c3] dark:text-[#888eb0] font-bold text-[12px]">
                                        {item.quantity} x £{item.price.toFixed(2)}
                                    </p>
                                </div>
                                <p className="hidden md:block text-center text-[#7e88c3] dark:text-[#dfe3fa] font-bold text-[12px]">{item.quantity}</p>
                                <p className="hidden md:block text-right text-[#7e88c3] dark:text-[#dfe3fa] font-bold text-[12px]">£{item.price.toFixed(2)}</p>
                                <p className="text-right font-bold text-[12px] text-[#0c0e16] dark:text-white transition-colors">£{(item.quantity * item.price).toFixed(2)}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex justify-between items-center bg-[#373b53] dark:bg-[#0c0e16] p-6 md:p-8 rounded-b-lg text-white transition-colors">
                    <p className="text-[11px]">Amount Due</p>
                    <p className="text-xl md:text-2xl font-bold">£{invoice.total.toFixed(2)}</p>
                </div>
            </div>

            {/* Mobile Action Bar */}
            <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-[#1e2139] p-6 flex justify-center gap-2 shadow-[0_-10px_20px_rgba(0,0,0,0.05)] z-20 transition-colors">
                <button onClick={handleEditClick} className="bg-[#f9fafe] dark:bg-[#252945] text-[#7e88c3] dark:text-[#dfe3fa] px-6 py-4 rounded-full font-bold cursor-pointer active:scale-95 transition-all">Edit</button>
                <button onClick={() => setIsDeleteModalOpen(true)} className="bg-[#ec5757] text-white px-6 py-4 rounded-full font-bold cursor-pointer active:scale-95 transition-all">Delete</button>
                {invoice.status !== 'paid' && (<button onClick={handleMarkAsPaid} className="bg-[#7c5dfa] text-white px-6 py-4 rounded-full font-bold cursor-pointer active:scale-95 transition-all">Mark as Paid</button>)}
            </div>
        </div>
    );
}
   