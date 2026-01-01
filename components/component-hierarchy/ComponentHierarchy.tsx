"use client";

import { useState } from "react";
import { StatSection } from "./StatSection"
import { Data, Table } from "./Table"
import { TableModal } from "./TableModal";

const dashboard_data = {
    table_data: [
        {
            id: 1,
            name: "Jay Jay",
            amount: 2000,
            discription: "Refund Payment",
        },
        {
            id: 2,
            name: "Jay Jay",
            amount: 2000,
            discription: "Refund Payment",
        },
        {
            id: 3,
            name: "Jay Jay",
            amount: 2000,
            discription: "Refund Payment",
        },
        {
            id: 4,
            name: "Jay Jay",
            amount: 2000,
            discription: "Refund Payment",
        },
        {
            id: 5,
            name: "Jay Jay",
            amount: 2000,
            discription: "Refund Payment",
        },
    ],
    stats: [
        {
            title: "Users",
            value: 10,
            is_currency: false,
        },
        {
            title: "Revenew",
            value: 1000,
            is_currency: true,
        },
        {
            title: "Post",
            value: 30,
            is_currency: false,
        }
    ],
}



export const ComponentHierarchyComponent = () => {
    const [openModal, setOpenModal] = useState(false);
    const [tableData, setTableData] = useState<Data | null>(null);
    return(
        <div className="p-10 space-y-10">
            <StatSection stats={dashboard_data.stats} />
            <div>Chart</div>
            <Table 
             table_data={dashboard_data.table_data}
             opentModal={setOpenModal}
             setTableData={setTableData}
              />
            { 
                openModal && (
                    <TableModal data={tableData} closeModal={() => setOpenModal(false)} />
                )
            }
        </div>
    )
}