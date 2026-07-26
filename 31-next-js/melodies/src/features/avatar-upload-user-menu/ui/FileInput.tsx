"user client";
import { RefObject } from "react";

interface IFileInput {
    onSelectFile: (file: File) => void;
    inputRef: RefObject<HTMLInputElement | null>;
};

const FileInput = ({ onSelectFile, inputRef }: IFileInput) => {
    const handleUploadFile = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        onSelectFile(file);
    };

    return (
        <>
            <input
                ref={inputRef}
                onChange={(e) => {
                    handleUploadFile(e);
                }}
                accept="image/*"
                type="file"
                placeholder="change photo"
                style={{ display: "none" }}
            />
        </>
    )
};

export default FileInput;
