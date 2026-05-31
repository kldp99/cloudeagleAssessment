import { useEffect } from "react";

interface Props {
    hasUnsavedChanges: boolean;
}

const UnsavedChangesPrompt = ({
    hasUnsavedChanges,
}: Props) => {
    useEffect(() => {
        const handleBeforeUnload = (
            e: BeforeUnloadEvent
        ) => {
            if (!hasUnsavedChanges)
                return;

            e.preventDefault();

            e.returnValue = "";
        };

        window.addEventListener(
            "beforeunload",
            handleBeforeUnload
        );

        return () =>
            window.removeEventListener(
                "beforeunload",
                handleBeforeUnload
            );
    }, [hasUnsavedChanges]);

    return null;
};

export default UnsavedChangesPrompt;