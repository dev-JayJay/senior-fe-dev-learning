import { Data } from "./Table"

interface TableModalProps {
    data: Data | null;
    closeModal: () => void;
}

export const TableModal = ({data, closeModal}: TableModalProps) => {
    return (
        <div className="fixed top-0 left-0 w-full h-screen z-30 bg-black/25 flex items-center justify-center">
            <div className="bg-white p-6 rounded-md shadow-lg">
                {data && (
                    <>
                        {data ? (
                            <>
                                <p>ID: {data.id}</p>
                                <p>Name: {data.name}</p>
                                <p>Amount: {data.amount}</p>
                                <p>Description: {data.discription}</p>
                            </>
                        ) : (
                            <p>No data available</p>
                        )}
                    </>
                )}
                <button className="w-full text-center mt-4 border text-xs p-2 rounded-md shadow-md" onClick={() => closeModal()}>close</button>
            </div>
        </div>
    )
}