import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction, } from "@reduxjs/toolkit";
import type { Employee } from "../../types/employee";

interface TableState {
    data: Employee[];
    originalData: Employee[];
    unsavedChanges: Record<number, boolean>;
}

const initialState: TableState = {
    data: [],
    originalData: [],
    unsavedChanges: {},
};

const tableSlice = createSlice({
    name: "table",
    initialState,

    reducers: {
        setData: (
            state,
            action: PayloadAction<Employee[]>
        ) => {
            state.data = action.payload;
            state.originalData = JSON.parse(
                JSON.stringify(action.payload)
            );
        },
        updateCell: (
            state,
            action: PayloadAction<{
                id: number;
                field: keyof Employee;
                value: string | number;
            }>
        ) => {
            const row = state.data.find(
                (r) => r.id === action.payload.id
            );
            if (row) {
                (row[
                    action.payload.field
                ] as any) =
                    action.payload.value;

                state.unsavedChanges[action.payload.id] = true;
            }
        },

        saveRow: (
            state,
            action: PayloadAction<number>
        ) => {
            const index =
                state.data.findIndex(
                    (r) => r.id === action.payload
                );

            state.originalData[index] =
                JSON.parse(
                    JSON.stringify(
                        state.data[index]
                    )
                );

            delete state.unsavedChanges[action.payload];
        },

        cancelRow: (
            state,
            action: PayloadAction<number>
        ) => {
            const index =
                state.data.findIndex(
                    (r) => r.id === action.payload
                );

            state.data[index] =
                JSON.parse(
                    JSON.stringify(
                        state.originalData[index]
                    )
                );

            delete state.unsavedChanges[action.payload];
        },

        undoRow: (
            state,
            action: PayloadAction<number>
        ) => {
            const index =
                state.data.findIndex(
                    (r) => r.id === action.payload
                );

            state.data[index] =
                JSON.parse(
                    JSON.stringify(
                        state.originalData[index]
                    )
                );

            delete state.unsavedChanges[action.payload];
        },
    },
});

export const {
    setData,
    updateCell,
    saveRow,
    cancelRow,
    undoRow,
} = tableSlice.actions;

export default tableSlice.reducer;