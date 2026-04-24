import { useState } from "react";
import { Trash2 } from "lucide-react";
import type { Invoice } from "../types/invoice";
import { generateId } from "../utils/storage";

interface Props {
    invoice?: Invoice;
    onClose: () => void;
    onSubmit: (inv: Invoice) => void;
}

const formatDate = (dateString: string) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
    }).replace(/,/g, ''); // Result: "23 Apr 2023"
};
export default function InvoiceForm({ invoice, onClose, onSubmit }: Props) {
    const [errors, setErrors] = useState<Record<string, boolean>>({});
    const [items, setItems] = useState<Invoice["items"]>(invoice ? invoice.items : []);
    const [generatedId] = useState(() => invoice?.id || generateId());
    const [formData, setFormData] = useState({
        senderStreet: invoice?.senderAddress.street || "",
        senderCity: invoice?.senderAddress.city || "",
        senderPostCode: invoice?.senderAddress.postCode || "",
        senderCountry: invoice?.senderAddress.country || "",
        clientName: invoice?.clientName || "",
        clientStreet: invoice?.clientAddress.street || "",
        clientCity: invoice?.clientAddress.city || "",
        clientPostCode: invoice?.clientAddress.postCode || "",
        clientCountry: invoice?.clientAddress.country || "",
        clientEmail: invoice?.clientEmail || "",
        description: invoice?.description || "",
        createdAt: invoice?.createdAt || new Date().toISOString().split('T')[0], // Default to today
        paymentTerms: invoice?.paymentTerms || 30,
    });
    const isEditing = !!invoice;
    const calculateGrandTotal = () => {
        return items.reduce((acc, item) => acc + item.total, 0);
    };

    const validateForm = () => {
        const newErrors: Record<string, boolean> = {};

        if (!formData.senderStreet) newErrors.senderStreet = true;
        if (!formData.clientName) newErrors.clientName = true;
        if (!formData.clientEmail.includes("@")) newErrors.clientEmail = true;
        if (items.length === 0) newErrors.itemsLength = true;

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };



    const handleInputChange = (field: string, value: string) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
        if (errors[field]) {
            setErrors((prev) => ({ ...prev, [field]: false }));
        }
    };


    const handleItemChange = (index: number, field: keyof Invoice["items"][number], value: string) => {
        const updatedItems = [...items];
        const item = updatedItems[index];

        if (field === "quantity" || field === "price") {
            const numValue = value === "" ? 0 : Number(value);
            item[field] = numValue;
            item.total = item.quantity * item.price;
        }
        else if (field === "name") {
            item.name = value;
        }
        setItems(updatedItems);
    };

    const addNewItem = () => {
        setItems([...items, { name: "", quantity: 1, price: 0, total: 0 }]);
    }
    const removeItem = (index: number) => {
        setItems(items.filter((_, i) => i !== index));
    }

    const calculatePaymentDue = (startDate: string, terms: number) => {
        const date = new Date(startDate);
        date.setDate(date.getDate() + Number(terms));
        return date.toISOString().split('T')[0]; // Returns YYYY-MM-DD
    };
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!validateForm()) return;

        const finalInvoice: Invoice = {
            id: generatedId,
            ...formData,
            paymentDue: calculatePaymentDue(formData.createdAt, formData.paymentTerms),
            clientName: formData.clientName,
            clientEmail: formData.clientEmail,
            description: formData.description,
            senderAddress: {
                street: formData.senderStreet,
                city: formData.senderCity,
                postCode: formData.senderPostCode,
                country: formData.senderCountry,
            },
            clientAddress: {
                street: formData.clientStreet,
                city: formData.clientCity,
                postCode: formData.clientPostCode,
                country: formData.clientCountry,
            },
            items: items,
            total: calculateGrandTotal(),
            status: "pending",
        } as Invoice;

        onSubmit(finalInvoice);
        onClose();
    };

    const handleSaveAsDraft = () => {
        const rawDueDate = calculatePaymentDue(formData.createdAt, formData.paymentTerms);
        const draftInvoice: Invoice = {
            id: generatedId,
            ...formData,
            createdAt: formatDate(formData.createdAt),
            paymentDue: formatDate(rawDueDate),
            clientName: formData.clientName,
            clientEmail: formData.clientEmail,
            description: formData.description,
            senderAddress: {
                street: formData.senderStreet,
                city: formData.senderCity,
                postCode: formData.senderPostCode,
                country: formData.senderCountry,
            },
            clientAddress: {
                street: formData.clientStreet,
                city: formData.clientCity,
                postCode: formData.clientPostCode,
                country: formData.clientCountry,
            },
            items: items,
            total: calculateGrandTotal(),
            status: "draft",
        } as Invoice;

        onSubmit(draftInvoice);
        onClose();
    };


    return (
        <div className="p-6 md:p-14 bg-white dark:bg-[#141625] transition-colors duration-300">
            <h1 className="text-2xl font-bold mb-12 dark:text-white">
                {isEditing ? (
                    <>Edit <span className="text-[#7e88c3]">#</span>{invoice.id}</>
                ) : (
                    <>New Invoice </>
                )}
            </h1>

            <form onSubmit={handleSubmit} className="space-y-10 pb-24">
                <section>
                    <p className="text-[#7c5dfa] font-bold text-sm mb-6">Bill From</p>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                        <div className="col-span-2 md:col-span-3 flex flex-col gap-2">
                            <label className={`text-[12px] font-medium ${errors.senderStreet ? 'text-[#ec5757]' : 'text-[#7e88c3] dark:text-[#dfe3fa]'}`}>Street Address</label>
                            <input type="text" value={formData.senderStreet} onChange={(e) => handleInputChange('senderStreet', e.target.value)} className="border border-[#dfe3fa] dark:border-[#252945] p-4 rounded-md font-bold focus:outline-[#7c5dfa] bg-white dark:bg-[#1e2139] dark:text-white transition-colors" />
                        </div>
                        <div className="flex flex-col gap-2">
                            <label className={`text-[12px] font-medium ${errors.senderCity ? 'text-[#ec5757]' : 'text-[#7e88c3] dark:text-[#dfe3fa]'}`}>City</label>
                            <input type="text" value={formData.senderCity} onChange={(e) => handleInputChange('senderCity', e.target.value)} className="bg-white dark:bg-[#1e2139] dark:text-white border border-[#dfe3fa] dark:border-[#252945] p-4 rounded-md font-bold focus:outline-[#7c5dfa] transition-colors" />
                        </div>
                        <div className="flex flex-col gap-2">
                            <label className={`text-[12px] font-medium ${errors.senderPostCode ? 'text-[#ec5757]' : 'text-[#7e88c3] dark:text-[#dfe3fa]'}`}>Post Code</label>
                            <input type="text" value={formData.senderPostCode} onChange={(e) => handleInputChange('senderPostCode', e.target.value)} className="bg-white dark:bg-[#1e2139] dark:text-white border border-[#dfe3fa] dark:border-[#252945] p-4 rounded-md font-bold focus:outline-[#7c5dfa] transition-colors" />
                        </div>
                        <div className="flex flex-col col-span-2 md:col-span-1 gap-2">
                            <label className={`text-[12px] font-medium ${errors.senderCountry ? 'text-[#ec5757]' : 'text-[#7e88c3] dark:text-[#dfe3fa]'}`}>Country</label>
                            <input type="text" value={formData.senderCountry} onChange={(e) => handleInputChange('senderCountry', e.target.value)} className="bg-white dark:bg-[#1e2139] dark:text-white border border-[#dfe3fa] dark:border-[#252945] p-4 rounded-md font-bold focus:outline-[#7c5dfa] transition-colors" />
                        </div>
                    </div>
                </section>

                <section>
                    <p className="text-[#7c5dfa] font-bold text-sm mb-6">Bill To</p>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                        <div className="col-span-2 md:col-span-3 flex flex-col gap-2">
                            <label className={`text-[12px] font-medium ${errors.clientName ? 'text-[#ec5757]' : 'text-[#7e88c3] dark:text-[#dfe3fa]'}`}>Client's Name</label>
                            <input type="text" value={formData.clientName} onChange={(e) => handleInputChange('clientName', e.target.value)} className="bg-white dark:bg-[#1e2139] dark:text-white border border-[#dfe3fa] dark:border-[#252945] p-4 rounded-md font-bold focus:outline-[#7c5dfa] transition-colors" />
                        </div>
                        <div className="col-span-2 md:col-span-3 flex flex-col gap-2">
                            <label className={`text-[12px] font-medium ${errors.clientEmail ? 'text-[#ec5757]' : 'text-[#7e88c3] dark:text-[#dfe3fa]'}`}>Client's Email</label>
                            <input type="email" value={formData.clientEmail} onChange={(e) => handleInputChange('clientEmail', e.target.value)} className="bg-white dark:bg-[#1e2139] dark:text-white border border-[#dfe3fa] dark:border-[#252945] p-4 rounded-md font-bold focus:outline-[#7c5dfa] transition-colors" />
                        </div>
                        <div className="col-span-2 md:col-span-3 flex flex-col gap-2">
                            <label className={`text-[12px] font-medium ${errors.clientStreet ? 'text-[#ec5757]' : 'text-[#7e88c3] dark:text-[#dfe3fa]'}`}>Street Address</label>
                            <input type="text" value={formData.clientStreet} onChange={(e) => handleInputChange('clientStreet', e.target.value)} className="bg-white dark:bg-[#1e2139] dark:text-white border border-[#dfe3fa] dark:border-[#252945] p-4 rounded-md font-bold focus:outline-[#7c5dfa] transition-colors" />
                        </div>
                        <div className="flex flex-col gap-2">
                            <label className={`text-[12px] font-medium ${errors.clientCity ? 'text-[#ec5757]' : 'text-[#7e88c3] dark:text-[#dfe3fa]'}`}>City</label>
                            <input type="text" value={formData.clientCity} onChange={(e) => handleInputChange('clientCity', e.target.value)} className="bg-white dark:bg-[#1e2139] dark:text-white border border-[#dfe3fa] dark:border-[#252945] p-4 rounded-md font-bold focus:outline-[#7c5dfa] transition-colors" />
                        </div>
                        <div className="flex flex-col gap-2">
                            <label className={`text-[12px] font-medium ${errors.clientPostCode ? 'text-[#ec5757]' : 'text-[#7e88c3] dark:text-[#dfe3fa]'}`}>Post Code</label>
                            <input type="text" value={formData.clientPostCode} onChange={(e) => handleInputChange('clientPostCode', e.target.value)} className="bg-white dark:bg-[#1e2139] dark:text-white border border-[#dfe3fa] dark:border-[#252945] p-4 rounded-md font-bold focus:outline-[#7c5dfa] transition-colors" />
                        </div>
                        <div className="flex flex-col col-span-2 md:col-span-1 gap-2">
                            <label className={`text-[12px] font-medium ${errors.clientCountry ? 'text-[#ec5757]' : 'text-[#7e88c3] dark:text-[#dfe3fa]'}`}>Country</label>
                            <input type="text" value={formData.clientCountry} onChange={(e) => handleInputChange('clientCountry', e.target.value)} className="bg-white dark:bg-[#1e2139] dark:text-white border border-[#dfe3fa] dark:border-[#252945] p-4 rounded-md font-bold focus:outline-[#7c5dfa] transition-colors" />
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:col-span-3">
                            <div className="flex flex-col gap-2">
                                <label className={`text-[12px] font-medium ${errors.createdAt ? 'text-[#ec5757]' : 'text-[#7e88c3] dark:text-[#dfe3fa]'}`}>Invoice Date</label>
                                <input
                                    type="date"
                                    value={formData.createdAt}
                                    onChange={(e) => handleInputChange("createdAt", e.target.value)}
                                    className={`bg-white dark:bg-[#1e2139] dark:text-white border p-4 rounded-md font-bold focus:outline-[#7c5dfa] transition-colors ${errors.createdAt ? "border-[#ec5757]" : "border-[#dfe3fa] dark:border-[#252945]"}`}
                                />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label className={`text-[12px] font-medium ${errors.paymentTerms ? 'text-[#ec5757]' : 'text-[#7e88c3] dark:text-[#dfe3fa]'}`}>Payment Terms</label>
                                <select
                                    value={formData.paymentTerms}
                                    onChange={(e) => handleInputChange("paymentTerms", e.target.value)}
                                    className={`bg-white dark:bg-[#1e2139] dark:text-white border p-4 rounded-md font-bold focus:outline-[#7c5dfa] transition-colors ${errors.paymentTerms ? "border-[#ec5757]" : "border-[#dfe3fa] dark:border-[#252945]"}`}
                                >
                                    <option value={1}>Net 1 Day</option>
                                    <option value={7}>Net 7 Days</option>
                                    <option value={14}>Net 14 Days</option>
                                    <option value={30}>Net 30 Days</option>
                                </select>
                            </div>
                        </div>

                        <div className="col-span-2 md:col-span-3 flex flex-col gap-2">
                            <label className={`text-[12px] font-medium ${errors.description ? 'text-[#ec5757]' : 'text-[#7e88c3] dark:text-[#dfe3fa]'}`}>Project Description</label>
                            <input
                                type="text"
                                value={formData.description}
                                onChange={(e) => handleInputChange("description", e.target.value)}
                                className="bg-white dark:bg-[#1e2139] dark:text-white border border-[#dfe3fa] dark:border-[#252945] p-4 rounded-md font-bold focus:outline-[#7c5dfa] transition-colors"
                            />
                        </div>
                    </div>
                </section>

                <section>
                    <h3 className="text-[#777f98] dark:text-white text-lg font-bold mb-4">Item List</h3>
                    <div className="space-y-4">
                        <div className="hidden md:grid grid-cols-5 gap-4 text-[#7e88c3] text-sm">
                            <p className="col-span-2">Item Name</p>
                            <p>Qty.</p>
                            <p>Price</p>
                            <p>Total</p>
                        </div>

                        {items.map((item, index) => (
                            <div key={index} className="grid grid-cols-2 md:grid-cols-5 gap-4 items-center">
                                <div className="col-span-2 md:col-span-2 flex flex-col gap-2">
                                    <label className="md:hidden text-[12px] font-medium text-[#7e88c3] dark:text-[#dfe3fa]">Item Name</label>
                                    <input type="text" value={item.name} onChange={(e) => handleItemChange(index, "name", e.target.value)} className="border border-[#dfe3fa] dark:border-[#252945] p-4 bg-white dark:bg-[#1e2139] dark:text-white rounded-md font-bold focus:outline-[#7c5dfa] transition-colors" />
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label className="md:hidden text-[12px] font-medium text-[#7e88c3] dark:text-[#dfe3fa]">Qty.</label>
                                    <input type="number" value={item.quantity === 0 ? "" : item.quantity} onChange={(e) => handleItemChange(index, "quantity", e.target.value)} className="bg-white dark:bg-[#1e2139] dark:text-white border border-[#dfe3fa] dark:border-[#252945] p-4 rounded-md font-bold focus:outline-[#7c5dfa] transition-colors" />
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label className="md:hidden text-[12px] font-medium text-[#7e88c3] dark:text-[#dfe3fa]">Price</label>
                                    <input type="number" value={item.price === 0 ? "" : item.price} onChange={(e) => handleItemChange(index, "price", e.target.value)} className="bg-white dark:bg-[#1e2139] dark:text-white border border-[#dfe3fa] dark:border-[#252945] p-4 rounded-md font-bold focus:outline-[#7c5dfa] transition-colors" />
                                </div>
                                <div className="flex items-center justify-between gap-4 md:pt-0 pt-6">
                                    <div className="flex flex-col gap-2">
                                        <label className="md:hidden text-[12px] font-medium text-[#7e88c3] dark:text-[#dfe3fa]">Total</label>
                                        <p className="font-bold text-[#7e88c3] dark:text-[#dfe3fa]">{(item.total).toFixed(2)}</p>
                                    </div>
                                    <button onClick={() => removeItem(index)} type="button" className="hover:text-red-500 transition-colors active:scale-90"><Trash2 size={18} className="text-[#7e88c3] cursor-pointer" /></button>
                                </div>
                            </div>
                        ))}
                    </div>
                    <button onClick={addNewItem} type="button" className="w-full mt-4 bg-[#f9fafe] dark:bg-[#252945] text-[#7e88c3] dark:text-[#dfe3fa] font-bold p-4 rounded-full hover:bg-[#dfe3fa] dark:hover:bg-[#dfe3fa] dark:hover:text-[#7e88c3] transition-all active:scale-[0.99] cursor-pointer">
                        + Add New Item
                    </button>
                    {errors.itemsLength && (
                        <p className="text-[#ec5757] text-[10px] font-bold mt-2">- An item must be added</p>
                    )}
                </section>

                <div className="sticky bottom-0 left-0 right-0 flex justify-between items-center bg-white dark:bg-[#1e2139] p-6 md:p-14 -mx-6 md:-mx-14 shadow-[0_-20px_20px_rgba(0,0,0,0.05)] z-10 transition-colors">
                    {isEditing ? (
                        <div className="flex justify-end w-full gap-2">
                            <button type="button" onClick={onClose} className="bg-[#f9fafe] dark:bg-[#252945] text-[#7e88c3] dark:text-[#dfe3fa] rounded-full px-6 py-4 font-bold cursor-pointer hover:bg-[#dfe3fa] transition-colors active:scale-95">
                                Cancel
                            </button>
                            <button type="submit" className="bg-[#7c5dfa] text-white rounded-full px-6 py-4 font-bold cursor-pointer hover:bg-[#9277ff] transition-colors active:scale-95">
                                Save Changes
                            </button>
                        </div>
                    ) : (
                        <>
                            <button type="button" onClick={onClose} className="bg-[#f9fafe] dark:bg-[#252945] text-[#7e88c3] dark:text-[#dfe3fa] rounded-full px-4 md:px-6 py-4 font-bold cursor-pointer hover:bg-[#dfe3fa] transition-colors active:scale-95">
                                Discard
                            </button>
                            <div className="flex gap-2">
                                <button onClick={handleSaveAsDraft} type="button" className="bg-[#373b53] text-[#888eb0] dark:text-[#dfe3fa] rounded-full px-4 md:px-6 py-4 font-bold cursor-pointer hover:bg-[#0c0e16] transition-colors active:scale-95">
                                    Draft
                                </button>
                                <button type="submit" className="bg-[#7c5dfa] text-white rounded-full px-4 md:px-6 py-4 font-bold cursor-pointer hover:bg-[#9277ff] transition-colors active:scale-95">
                                    Save & Send
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </form>
        </div>
    );
}