import TextField from "@mui/material/TextField";

const EditableCell = ({
  value,
  onChange,
  type = "text",
}: any) => {
  return (
    <TextField
      size="small"
      value={value}
      type={type}
      onChange={(e) =>
        onChange(
          type === "number"
            ? Number(e.target.value)
            : e.target.value
        )
      }
    />
  );
};

export default EditableCell;