

export default function EmptyInvoice() {
    return (
        <div className="flex flex-col items-center justify-center text-center mt-12">
            <img src="/empty.png" alt="No invoices" className="mb-10 w-50 h-40" />

            <h2 className="text-[20px] font-bold text-[#0c0e16] dark:text-white tracking-[-0.63px]">
                There is nothing here
            </h2>

            <p className="text-[#888eb0] text-[12px] mt-6 max-w-55 leading-4">
                Create an invoice by clicking the </p>
            <p className="text-[#888eb0] text-[12px] mt-2 max-w-55 leading-4"> <span className="font-bold"> New Invoice</span> button and get started
            </p>
        </div>
    );
}