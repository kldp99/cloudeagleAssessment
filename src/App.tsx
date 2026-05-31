import { useEffect, useState } from "react";
import { Alert, Container } from "@mui/material";
import EditableTable from "./components/EditableTable";
import TableToolbar from "./components/TableToolbar";
import UnsavedChangesPrompt from "./components/UnsavedChangesPrompt";
import { exportCSV } from "./utils/exportCSV";
import { useAppSelector } from "./hooks/useAppSelector";
import { useAppDispatch } from "./hooks/useAppDispatch";
import { empData } from "./utils/generateData";
import { setData } from "./features/table/tableSlice";

function App() {
    const dispatch = useAppDispatch();
    const [search, setSearch] = useState("");
    const data = useAppSelector((state: any) => state.table.data);

    const unSaveRows = useAppSelector(
        (state) => Object.keys(state.table.unsavedChanges)
    );

    const hasUnsavedChanges = unSaveRows?.length > 0;

    const exportData = search
        ? data.filter((item: any) =>
            Object.values(item)
                .join(" ")
                .toLowerCase()
                .includes(search.toLowerCase())
        )
        : data;

    useEffect(() => {
        dispatch(setData(empData));
    }, [dispatch]);


    return (
        <Container
            maxWidth="xl"
            sx={{
                mt: 1,
            }}
        >
            <UnsavedChangesPrompt
                hasUnsavedChanges={
                    hasUnsavedChanges
                }
            />

            {hasUnsavedChanges && (
                <Alert
                    severity="warning"
                    sx={{
                        mb: 2,
                    }}
                >
                    You have unsaved changes in row ID(s): {unSaveRows?.join(", ")} Save or cancel your edits before leaving.
                </Alert>
            )}

            <TableToolbar
                search={search}
                setSearch={
                    setSearch
                }
                onExport={() =>
                    exportCSV(exportData)
                }
            />

            <EditableTable
                globalFilter={search}
            />
        </Container>
    );
}

export default App;