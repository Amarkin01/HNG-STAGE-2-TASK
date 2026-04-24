import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import InvoiceDetails from "./pages/InvoiceDetails";
import SideBar from "./components/SideBar";
import { invoices as initialData } from "./data/invoice";
import type { Invoice } from "./types/invoice";

function App() {
    const [invoices, setInvoices] = useState<Invoice[]>(() => {
        const savedInvoices = localStorage.getItem("invoice-app-data");
        return savedInvoices ? JSON.parse(savedInvoices) : initialData;
    });

    useEffect(() => {
        localStorage.setItem("invoice-app-data", JSON.stringify(invoices));
    }, [invoices]);

    const updateInvoice = (updatedInvoice: Invoice) => {
        setInvoices(prev => prev.map(inv => inv.id === updatedInvoice.id ? updatedInvoice : inv));
    };

    const deleteInvoice = (id: string) => {
        setInvoices(prev => prev.filter(inv => inv.id !== id));
    };

    const addInvoice = (newInvoice: Invoice) => {
        setInvoices((prev) => [...prev, newInvoice]);
    };

    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        localStorage.setItem('theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => prev === 'light' ? 'dark' : 'light');
    };

    return (
        <div className="flex flex-col lg:flex-row bg-[#f8f8fb] dark:bg-[#141625] min-h-screen transition-colors duration-300">
            <SideBar theme={theme} onToggleTheme={toggleTheme} />
            <main className="flex-1 pt-[72px] md:pt-[80px] lg:pt-0 lg:pl-[103px]">

                <Routes>
                    <Route
                        path="/"
                        element={<Home invoices={invoices} addInvoice={addInvoice} />}
                    />
                    <Route
                        path="/invoice/:id"
                        element={
                            <InvoiceDetails
                                invoices={invoices}
                                updateInvoice={updateInvoice}
                                deleteInvoice={deleteInvoice}
                            />
                        }
                    />
                </Routes>
            </main>
        </div>
    );
}

export default App;