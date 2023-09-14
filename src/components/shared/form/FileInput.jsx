import { useEffect, useRef } from "react";

export const FileInput = ({ fileList = [], onChange, ...rest }) => {
  const inputRef = useRef(null);

  useEffect(() => {
    if (inputRef.current) {
      const dataTransfer = new DataTransfer();
      fileList.forEach((file) => dataTransfer.items.add(file));
      inputRef.current.files = dataTransfer.files;
    }
  }, [fileList]);

  return (
    <input
      type="file"
      ref={inputRef}
      data-testid="uploader"
      multiple
      onChange={(e) => {
        onChange(e.target.files);
      }}
      {...rest}
    />
  );
};
