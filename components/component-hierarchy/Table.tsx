export interface Data {
    id: number;
    name: string
    amount: number
    discription: string;
}

interface TableData {
    table_data: Data[];
    opentModal: (prev: boolean) => void;
    setTableData: (data: Data) => void;
}


export const Table = ({table_data, opentModal, setTableData}: TableData) => {
    return(
        <div>
            <table className="w-full">
                <thead>
                    <tr className="text-center border py-3 rounded-md">
                        <th className="py-3">ID</th>
                        <th className="py-3">Name</th>
                        <th className="py-3">Amount</th>
                        <th className="py-3">Discription</th>
                        <th className="py-3">Action</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        table_data.map((data, index) => {
                            return (
                                <tr key={index} className="text-center border rounded-md">
                                    <td className="py-3">{data.id}</td>
                                    <td>{data.name}</td>
                                    <td>{data.amount}</td>
                                    <td>{data.discription}</td>
                                    <td><button onClick={() => {
                                        setTableData(data);
                                        opentModal(true)
                                    }} className="text-xs border p-2 rounded-md">View Details</button></td>
                                </tr>
                            )
                        })
                    }
                </tbody>
            </table>
        </div>
    )
}