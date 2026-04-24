interface Props {
    invoiceId: string;
    onClose: () => void;
    onDelete: () => void;
}

export default function DeleteModal({ invoiceId, onClose, onDelete }: Props) {
    return (
        <div className="fixed inset-0 z-100 flex items-center justify-center p-6">

            <div className="fixed inset-0 bg-black/50" onClick={onClose} />

            <div className="relative bg-white dark:bg-[#141625] text-black dark:text-white p-8 md:p-12 rounded-lg max-w-120 w- shadow-lg">
                <h2 className="text-2xl font-bold mb-3">Confirm Deletion</h2>
                <p className="text-[#888eb0] leading-relaxed mb-8">
                    Are you sure you want to delete invoice #{invoiceId}? This action cannot be undone.
                </p>

                <div className="flex justify-end gap-2">
                    <button
                        onClick={onClose}
                        className="bg-[#f9fafe] dark:bg-[#252945] text-[#7e88c3] dark:text-[#dfe3fa] px-6 py-4 rounded-full font-bold hover:bg-[#dfe3fa] transition-colors cursor-pointer active:scale-95"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={onDelete}
                        className="bg-[#ec5757] text-white px-6 py-4 rounded-full font-bold hover:bg-[#ff9797] transition-colors cursor-pointer active:scale-95"
                    >
                        Delete
                    </button>
                </div>

            </div>
        </div>
    );
}