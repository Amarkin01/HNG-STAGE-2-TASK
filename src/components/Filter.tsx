import { useState } from 'react';
import type { InvoiceStatus, FilterProps } from '../types/invoice';

const Filter = ({ activeFilters, setActiveFilters }: FilterProps) => {
    const [isOpen, setIsOpen] = useState(false);
    const statuses: InvoiceStatus[] = ['draft', 'pending', 'paid'];

    const handleToggle = (status: InvoiceStatus) => {
        if (activeFilters.includes(status)) {
            setActiveFilters(activeFilters.filter((s) => s !== status));
        } else {
            setActiveFilters([...activeFilters, status]);
        }
    };

    return (
        <div className="relative inline-block">

            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-3 cursor-pointer group"
            >
                <div className="flex items-center gap-4 cursor-pointer">
                    <span className='text-black dark:text-white'>Filter by status</span>
                    <svg width="11" height="7" xmlns="http://www.w3.org/2000/svg">
                        <path d="m1 1 4.25 4.25L9.5 1" stroke="#7C5DFA" strokeWidth="2" fill="none" />
                    </svg>
                </div>
            </button>


            {isOpen && (
                <div className="absolute top-12 left-1/2 -translate-x-1/2 w-48 bg-white dark:bg-[#252945] shadow-[0_10px_20px_rgba(72,84,159,0.25)] rounded-lg p-6 flex flex-col gap-4 z-50 transition-colors">
                    {statuses.map((status) => (
                        <label
                            key={status}
                            className="flex items-center gap-4 cursor-pointer group w-full"
                        >
                            <div className="relative flex items-center justify-center">
                                <input
                                    type="checkbox"
                                    className="peer appearance-none w-4 h-4 bg-[#dfe3fa] dark:bg-[#1e2139] rounded-sm cursor-pointer border border-transparent group-hover:border-[#7c5dfa] checked:bg-[#7c5dfa] transition-all"
                                    checked={activeFilters.includes(status)}
                                    onChange={() => handleToggle(status)}
                                />

                                <svg className="absolute pointer-events-none hidden peer-checked:block w-2.5 h-2.5" viewBox="0 0 10 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M1.5 4.5L3.83333 6.83333L8.5 1.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                            </div>
                            <span className="capitalize font-bold text-[#0c0e16] dark:text-white text-[15px] tracking-[-0.25px] group-hover:text-[#7c5dfa] transition-colors">
                                {status}
                            </span>
                        </label>
                    ))}
                </div>
            )}

        </div>
    );
};

export default Filter;