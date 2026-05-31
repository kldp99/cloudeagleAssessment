import Button from "@mui/material/Button";

interface Props {
    onSave: () => void;
    onCancel: () => void;
    onUndo: () => void;
}

const RowActions = ({ onSave, onCancel, onUndo }: Props) => {
    return (
        <>
            <Button
                variant="outlined"
                color="success"
                onClick={onSave}
            >
                Save
            </Button>

            <Button
                variant="outlined"
                color="inherit"
                onClick={onCancel}
            >
                Cancel
            </Button>

            <Button
                variant="outlined"
                color="warning"
                onClick={onUndo}
            >
                Undo
            </Button>
        </>
    );
};

export default RowActions;