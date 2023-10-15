import { useEffect, useRef } from "react";

/**
 *
 * @param {import("react").ReactComponentElement<HTMLInputElement>} props
 * @param {File[]} props.fileList
 * @param {function} props.onChange
 * @returns
 */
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
      multiple
      onChange={(e) => {
        onChange(e.target.files);
        inputRef.current.value = '';
        inputRef.current.files = null;
      }}
      accept="image/*,.pdf"
      {...rest}
    />
  );
};
