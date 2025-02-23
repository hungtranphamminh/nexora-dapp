import { useState, KeyboardEvent, ChangeEvent } from "react";

// Update the type to match the store's type
interface UpdateData {
  title: string;
  description: string;
  categories: string[];
  imgUrl: string;
}

interface CategoriesInputProps {
  categories: string[];
  setField: (field: keyof UpdateData, value: any) => void;
  error?: string;
}

const CategoriesInput: React.FC<CategoriesInputProps> = ({
  categories,
  setField,
  error,
}) => {
  const [inputValue, setInputValue] = useState<string>("");

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const handleInputKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if ((e.key === "Enter" || e.key === ",") && !e.shiftKey) {
      e.preventDefault();
      const value = inputValue.trim();

      if (value && categories.length < 7) {
        const newCategories = [...categories, value];
        setField("categories", newCategories);
        setInputValue("");
      }
    }
  };

  const removeCategory = (indexToRemove: number): void => {
    const newCategories = categories.filter(
      (_, index) => index !== indexToRemove
    );
    setField("categories", newCategories);
  };

  return (
    <div className="mt-6">
      <div className="flex justify-between mb-2">
        <label className="text-[#666] text-[14px] leading-5 font-medium tracking-[-0.14px]">
          Categories
        </label>
        <span className="text-xs text-gray-500">{categories.length}/7</span>
      </div>

      <div className="w-full p-3 bg-[#F5F5F7] rounded-xl min-h-[48px]">
        <div className="flex flex-wrap gap-2 mb-2">
          {categories.map((category, index) => (
            <div
              key={index}
              className="flex items-center gap-1 px-2 py-1 bg-[rgba(6,132,249,0.16)] rounded-lg"
            >
              <span className="text-sm">{category}</span>
              <button
                type="button"
                onClick={() => removeCategory(index)}
                className="ml-1 text-[#0684F9] hover:text-gray-700"
              >
                ×
              </button>
            </div>
          ))}
        </div>

        <input
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          onKeyDown={handleInputKeyDown}
          placeholder={
            categories.length >= 7
              ? "Maximum categories reached"
              : "Type and press Enter to add categories"
          }
          disabled={categories.length >= 7}
          className="w-full bg-transparent text-[14px] leading-5 tracking-[-0.21px] text-[#1B1B1B] placeholder-[#AEAEAE] focus:outline-none"
        />
      </div>

      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
};

export default CategoriesInput;
