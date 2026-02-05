"use client";

import { useState } from "react";
import { StatSection } from "./StatSection"
import { Data, Table } from "./Table"
import { TableModal } from "./TableModal";
import SimpleAreaChart from "./Chart";
import * as dummy from "./dummy-data";




export const ComponentHierarchyComponent = () => {
    const [openModal, setOpenModal] = useState(false);
    const [tableData, setTableData] = useState<Data | null>(null);
    return(
        <div className="p-10 space-y-10">
            <StatSection stats={dummy.dashboard_data.stats} />
            <div>
                <SimpleAreaChart data={dummy.data} />
            </div>
            <Table 
             table_data={dummy.dashboard_data.table_data}
             setRowData={(row: Data) => {
                setTableData(row);
                setOpenModal(true);
             }}
              />
            { 
                openModal && (
                    <TableModal 
                    data={tableData} 
                    closeModal={() => setOpenModal(false)} />
                )
            }
        </div>
    )
}