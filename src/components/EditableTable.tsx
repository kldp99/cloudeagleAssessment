import { useMemo, useRef, useState } from "react";
import { Box, Paper } from "@mui/material";
import { flexRender, getCoreRowModel, getFilteredRowModel, getSortedRowModel, useReactTable } from "@tanstack/react-table";
import type { ColumnDef, SortingState } from "@tanstack/react-table";
import { useVirtualizer } from "@tanstack/react-virtual";
import type { Employee } from "../types/employee";
import EditableCell from "./EditableCell";
import RowActions from "./RowActions";
import { cancelRow, saveRow, undoRow, updateCell } from "../features/table/tableSlice";
import { useAppDispatch } from "../hooks/useAppDispatch";
import { useAppSelector } from "../hooks/useAppSelector";

interface Props {
    globalFilter: string;
}

const EditableTable = ({ globalFilter }: Props) => {
    const dispatch = useAppDispatch();
    const data = useAppSelector((state: any) => state.table.data);
    const [sorting, setSorting] = useState<SortingState>([]);
    const parentRef = useRef<HTMLDivElement>(null);
    const columns = useMemo<ColumnDef<Employee>[]>(
        () => [
            {
                accessorKey: "id",
                header: "ID",
            },

            {
                accessorKey: "name",

                header: "Name",

                cell: ({ row, getValue }) => (
                    <EditableCell
                        value={getValue()}
                        onChange={(value: any) =>
                            dispatch(
                                updateCell({
                                    id: row.original.id,
                                    field: "name",
                                    value: value as string,
                                }),
                            )
                        }
                    />
                ),
            },

            {
                accessorKey: "email",

                header: "Email",

                cell: ({ row, getValue }) => (
                    <EditableCell
                        value={getValue<string>()}
                        onChange={(value) =>
                            dispatch(
                                updateCell({
                                    id: row.original.id,
                                    field: "email",
                                    value: value as string,
                                }),
                            )
                        }
                    />
                ),
            },

            {
                accessorKey: "salary",

                header: "Salary",

                cell: ({ row, getValue }) => (
                    <EditableCell
                        type="number"
                        value={getValue<number>()}
                        onChange={(value: any) =>
                            dispatch(
                                updateCell({
                                    id: row.original.id,
                                    field: "salary",
                                    value: value as number,
                                }),
                            )
                        }
                    />
                ),
            },

            {
                id: "actions",

                header: () => (
                    <Box textAlign="right">
                        Actions
                    </Box>
                ),

                cell: ({ row }) => (
                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "flex-end",
                            gap: 1,
                        }}
                    >
                        <RowActions
                            onSave={() => dispatch(saveRow(row.original.id))}
                            onCancel={() => dispatch(cancelRow(row.original.id))}
                            onUndo={() => dispatch(undoRow(row.original.id))}
                        />
                    </Box>
                ),
            },
        ],
        [dispatch],
    );
    const table = useReactTable({ data, columns, state: { sorting, globalFilter, }, onSortingChange: setSorting, getCoreRowModel: getCoreRowModel(), getSortedRowModel: getSortedRowModel(), getFilteredRowModel: getFilteredRowModel() });

    const rows = table.getRowModel().rows;

    const virtualizer = useVirtualizer({
        count: rows.length,
        getScrollElement: () => parentRef.current,
        estimateSize: () => 60,
        overscan: 10,
    });


    return (
        <Paper
            elevation={3}
            sx={{
                p: 2,
                height: "calc(100vh - 120px)",
                display: "flex",
                flexDirection: "column",
            }}
        >
            <Box
                ref={parentRef}
                sx={{
                    flex: 1,
                    overflow: "auto",
                    border: "1px solid #ddd",
                }}
            >
                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: "80px 1.5fr 2fr 500px 160px",
                        position: "sticky",
                        top: 0,
                        background: "#fff",
                        zIndex: 10,
                        borderBottom: "1px solid #ddd",
                        fontWeight: 600,
                        height: 50,
                        alignItems: "center",
                        px: 2,
                    }}
                >
                    {table.getHeaderGroups()[0].headers.map(
                        (header) => (
                            <Box
                                key={header.id}
                                sx={{ cursor: "pointer" }}
                                onClick={() =>
                                    header.id != "actions" && header.column.toggleSorting()
                                }
                            >
                                {flexRender(
                                    header.column.columnDef.header,
                                    header.getContext()
                                )}

                                {header.id != "actions" && ({
                                    asc: " 🔼",
                                    desc: " 🔽",
                                }[
                                    header.column.getIsSorted() as string
                                ] ?? "")}
                            </Box>
                        )
                    )}
                </Box>

                <Box
                    sx={{
                        height: `${virtualizer.getTotalSize()}px`,
                        position: "relative",
                    }}
                >
                    {virtualizer
                        .getVirtualItems()
                        .map((virtualRow) => {
                            const row = rows[virtualRow.index];
                            return (
                                <Box
                                    key={row.id}
                                    sx={{
                                        position: "absolute",
                                        top: 0,
                                        left: 0,
                                        width: "100%",
                                        transform: `translateY(${virtualRow.start}px)`,
                                        display: "grid",
                                        gridTemplateColumns: "80px 1.5fr 2fr 500px 160px",
                                        alignItems: "center",
                                        minHeight: 60,
                                        borderBottom: "1px solid #eee",
                                        px: 2,
                                    }}
                                >
                                    {row
                                        .getVisibleCells()
                                        .map((cell) => (
                                            <Box
                                                key={cell.id}
                                            >
                                                {flexRender(
                                                    cell.column
                                                        .columnDef.cell,
                                                    cell.getContext()
                                                )}
                                            </Box>
                                        ))}
                                </Box>
                            );
                        })}
                </Box>
            </Box>
        </Paper>
    );
};

export default EditableTable;
