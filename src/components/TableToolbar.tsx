import { Box, Button, TextField, Typography } from "@mui/material";

interface Props {
    search: string;
    setSearch: (value: string) => void;
    onExport: () => void;
}

const TableToolbar = ({ search, setSearch, onExport }: Props) => {
    return (
        <Box
            sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 1,
                gap: 2,
            }}
        >
            <Typography
                variant="h6"
                sx={{
                    fontWeight: 600,
                    m: 0,
                }}
            >
                Advanced Editable Data Table
            </Typography>

            <Box
                sx={{
                    display: "flex",
                    gap: 1,
                    alignItems: "center",
                }}
            >
                <TextField
                    size="small"
                    label="Search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    sx={{
                        width: 220,
                    }}
                />
                <Button
                    variant="contained"
                    size="small"
                    onClick={(e) => setSearch("")}
                >
                    Clear Search
                </Button>

                <Button
                    variant="contained"
                    size="small"
                    onClick={onExport}
                >
                    Export CSV
                </Button>
            </Box>
        </Box>
    );
};

export default TableToolbar;
