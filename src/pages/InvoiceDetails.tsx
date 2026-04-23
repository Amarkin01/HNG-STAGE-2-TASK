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
        <div className="max-w-3xl mx-auto p-10 md:py-12">
            {isDeleteModalOpen && (
                <DeleteModal invoiceId={invoice.id} onClose={() => setIsDeleteModalOpen(false)} onDelete={handleDeleteClick} />
            )}
            {isEditOpen && (
                <div className="fixed inset-0 z-40 flex">
                    <div
                        className="fixed left-20 md:left-[103px] right-0 top-0 bottom-0 bg-black/50 backdrop-blur-sm"
                        onClick={() => setIsEditOpen(false)}
                    />

                    <div className="relative bg-white dark:bg-[#141625] w-full max-w-[616px] h-full overflow-y-auto animate-slide-in shadow-2xl ml-20 md:ml-[103px] rounded-r-[20px]">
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
                className="flex items-center gap-4 mb-8 font-bold text-[#0c0e16] hover:text-[#7e88c3] dark:text-white transition-colors cursor-pointer"
            >
                <ChevronLeft className="text-[#7c5dfa] dark:text-white" strokeWidth={3} size={18} />
                Go Back
            </button>

            <div className=" dark:text-white dark:bg-[#1e2139] flex justify-between items-center bg-white p-6 rounded-lg shadow-sm mb-6">
                <div className="flex items-center gap-3">
                    <span className="text-[#858bb2]">
                        Status
                    </span>
                    <StatusBadge status={invoice.status} />
                </div>
                <div className=" flex gap-2">
                    <button onClick={handleEditClick} className="bg-[#f9fafe] text-[#7e88c3] px-6 py-3 rounded-full font-bold cursor-pointer">Edit</button>
                    <button onClick={() => setIsDeleteModalOpen(true)} className="bg-[#ec5757] text-white px-6 py-3 rounded-full font-bold cursor-pointer">Delete</button>
                    {invoice.status !== 'paid' && (<button onClick={handleMarkAsPaid} className="bg-[#7c5dfa] text-white px-6 py-3 rounded-full font-bold cursor-pointer">Mark as Paid</button>)}
                </div>
            </div>

            <div className="  bg-white p-12 rounded-lg shadow-sm dark:text-white dark:bg-[#1e2139]  ">
                <div className="flex justify-between mb-8">
                    <div>
                        <h1 className="text-xl font-bold"><span className="text-[#7e88c3]">#</span>{invoice.id}</h1>
                        <p className="text-[#7e88c3]">{invoice.description}</p>
                    </div>
                    <div className="text-right text-[#7e88c3] text-sm">
                        <p> {invoice.senderAddress.street}</p>
                        <p> {invoice.senderAddress.city}</p>
                        <p> {invoice.senderAddress.postCode}</p>
                        <p> {invoice.senderAddress.country}</p>
                    </div>
                </div>
                <div className="grid grid-cols-4 gap-8 mb-12 ">
                    <div className="flex flex-col gap-8">
                        <div>
                            <p className="text-[#7e88c3]">Invoice Date</p>
                            <p className="font-bold text-lg">{invoice.createdAt}</p>
                        </div>
                        <div>
                            <p className="text-[#7e88c3]">Payment Due</p>
                            <p className="font-bold text-lg">{invoice.paymentDue}</p>
                        </div>
                    </div>
                    <div className="flex gap-9 flex-col">
                        <div>
                            <p className="text-[#7e88c3]">Bill to</p>
                            <p className="font-bold text-lg mb-2">{invoice.clientName}</p>
                        </div>
                        <div className="text-[#7e88c3] text-sm">
                            <p> {invoice.clientAddress.street}</p>
                            <p> {invoice.clientAddress.city}</p>
                            <p> {invoice.clientAddress.postCode}</p>
                            <p> {invoice.clientAddress.country}</p>
                        </div>
                    </div>
                    <div>
                        <p className="text-[#7e88c3] mb-2">Sent To</p>
                        <p className="font-bold text-lg ">{invoice.clientEmail}</p>
                    </div>

                </div>

                <div className="bg:white dark:bg-[#373b53] dark:text-white p-6 rounded-t-lg overflow-hidden">
                    <div className="grid grid-cols-4 gap-4 pt-8 px-8 mb-6 text-[#7e88c3] text-sm">
                        <p className="">Item Name</p>
                        <p className="text-center">QTY.</p>
                        <p className="text-right">Price</p>
                        <p className="text-right">Total</p>
                    </div>
                    <div className="px-8 pb-8">
                        {invoice.items.map((item, index) => (
                            <div key={index} className="grid grid-cols-4 gap-4 mb-8 last:mb-0 items-center">
                                <p className=" font-bold text-[#0c0e16]">{item.name}</p>
                                <p className="text-center text-[#7e88c3]">{item.quantity}</p>
                                <p className="text-right text-[#7e88c3]">£{item.price.toFixed(2)}</p>
                                <p className="text-right font-bold text-[#0c0e16]">£{(item.quantity * item.price).toFixed(2)}</p>
                            </div>
                        ))}
                    </div>

                </div>

                <div className="flex justify-between items-center bg-[#373b53] dark:bg-black dark:text-white p-8 rounded-b-lg text-white">
                    <p className="text-sm">Amount Due</p>
                    <p className="text-2xl font-bold">£{invoice.total.toFixed(2)}</p>
                </div>
            </div>
        </div>
    );
}   