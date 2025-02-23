import {
  useRef,
  useState,
  useEffect,
  FormEvent,
  KeyboardEvent,
  ChangeEvent,
} from "react";
import Image from "next/image";
import { usePopupStore } from "@/store/use-popup-store";
import { useUpdateStore } from "@/store/use-update-dapp";
import {
  publishDapps,
  updateDapps,
  uploadBatchCategory,
  uploadLogo,
} from "@/services/dapp";
import { triggerToast } from "@/utils/trigger-toast";
import defaultLogo from "@/images/publish/default-logo.png";
import CategoriesInput from "./input-categories";
import { extractCategoryIds } from "@/lib/utils";

interface FormErrors {
  title: string;
  description: string;
  categories: string;
  image: string;
}

interface UpdateDappParams {
  title: string;
  description: string;
  categories: number[];
  logo: string;
  cover: string;
}

export default function UpdatePopup(): JSX.Element {
  const {
    title,
    description,
    categories,
    imgUrl,
    setField,
    reset,
    id,
    setIsUpdate,
  } = useUpdateStore();

  const { close } = usePopupStore();
  const [titleCount, setTitleCount] = useState<number>(0);
  const [descCount, setDescCount] = useState<number>(0);
  const [errors, setErrors] = useState<FormErrors>({
    title: "",
    description: "",
    categories: "",
    image: "",
  });

  const fileInputRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [isValid, setIsValid] = useState<boolean>(false);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {
      title: "",
      description: "",
      categories: "",
      image: "",
    };

    if (!title.trim()) {
      newErrors.title = "Title is required";
    } else if (title.length < 3) {
      newErrors.title = "Title must be at least 3 characters";
    }

    if (!description.trim()) {
      newErrors.description = "Description is required";
    } else if (description.length < 10) {
      newErrors.description = "Description must be at least 10 characters";
    }

    if (categories.length === 0) {
      newErrors.categories = "At least one category is required";
    }

    if (!imgUrl) {
      newErrors.image = "Cover image is required";
    }

    setErrors(newErrors);

    const isFormValid = Object.values(newErrors).every((error) => !error);
    setIsValid(isFormValid);

    return isFormValid;
  };

  useEffect(() => {
    validateForm();
  }, [title, description, categories, imgUrl]);

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>): void => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      setErrors((prev) => ({
        ...prev,
        image: "File size should not exceed 2MB",
      }));
      return;
    }

    const validTypes = ["image/png", "image/jpeg", "image/jpg", "image/gif"];
    if (!validTypes.includes(file.type)) {
      setErrors((prev) => ({
        ...prev,
        image: "Please upload PNG, JPG, JPEG, or GIF files only",
      }));
      return;
    }

    const url = URL.createObjectURL(file);
    setField("imgUrl", url);
    setErrors((prev) => ({ ...prev, image: "" }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    if (!validateForm()) return;
    handleUpdateApp();
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLFormElement>): void => {
    if (e.key === "Enter" && e.target instanceof HTMLInputElement) {
      e.preventDefault();
    }
  };

  const handleUpdateApp = async (): Promise<void> => {
    let logoName = imgUrl;

    if (fileInputRef.current?.files?.length !== 0) {
      const logoNameResponse = await uploadLogo(
        fileInputRef.current?.files?.[0]!
      );

      logoName = logoNameResponse.data.fileName;
    }

    const categoriesIndexResponse = await uploadBatchCategory(categories);

    const categoriesIndex = extractCategoryIds(categoriesIndexResponse.data);

    try {
      const params: UpdateDappParams = {
        title,
        description,
        categories: categoriesIndex, // Using hardcoded values as in original code
        logo: logoName,
        cover: "cover",
      };

      await updateDapps(id, params);
      triggerToast("success", "App updated successfully!");
      setIsUpdate();
    } catch (error) {
      console.error(error);
      triggerToast("error", "Failed to update app");
    }
    close();
  };

  return (
    <div className="w-full mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="md:text-xl text-base font-semibold">Edit {title}</h2>
      </div>

      <form
        ref={formRef}
        onSubmit={handleSubmit}
        className="mt-10"
        onKeyDown={handleKeyDown}
      >
        {/* Image Upload */}
        <div className="flex items-start justify-start gap-5 md:flex-row flex-col">
          <div className="flex items-center justify-center w-[120px] h-[120px] rounded-full shrink-0">
            {imgUrl ? (
              imgUrl.startsWith("blob") ? (
                <Image
                  src={imgUrl}
                  alt="Cover"
                  width={120}
                  height={120}
                  className="w-full h-full object-cover rounded-full"
                />
              ) : (
                <Image
                  src={`https://love-ai-be-production.up.railway.app/api/file-upload/${imgUrl}`}
                  alt="Cover"
                  width={120}
                  height={120}
                  className="w-full h-full object-cover rounded-full"
                />
              )
            ) : (
              <Image src={defaultLogo} alt="Cover" />
            )}
          </div>

          <div className="flex-col flex md:items-start items-center">
            <p className="md:text-left text-center text-[16px] leading-6 font-semibold text-primary-black tracking-[-0.16px] mb-2">
              Upload Cover
            </p>
            <p className="md:text-left text-center text-[14px] leading-5 text-[#666] tracking-[-0.21px] max-w-[344px] mb-5">
              Image size should not exceed 2MB, supported file types: .png,
              .jpg, .jpeg, .gif
            </p>

            <input
              type="file"
              ref={fileInputRef}
              onChange={handleImageUpload}
              accept=".png,.jpg,.jpeg,.gif"
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="text-[14px] leading-5 font-semibold tracking-[-0.14px] md:mx-0 px-4 py-2 text-primary-black bg-white border border-[#D8D8D8] rounded-full hover:bg-gray-50"
            >
              Upload Image
            </button>
            {errors.image && (
              <p className="text-red-500 text-xs mt-1">{errors.image}</p>
            )}
          </div>
        </div>

        {/* Title */}
        <div className="mt-6">
          <div className="flex justify-between mb-2">
            <label className="text-[#666] text-[14px] leading-5 font-medium tracking-[-0.14px]">
              Title
            </label>
            <span className="text-xs text-gray-500">{titleCount}/100</span>
          </div>
          <input
            type="text"
            value={title}
            onChange={(e: ChangeEvent<HTMLInputElement>) => {
              const value = e.target.value;
              if (value.length <= 100) {
                setField("title", value);
                setTitleCount(value.length);
              }
            }}
            placeholder="Please enter no more than 100 words"
            className="w-full p-3 bg-[#F5F5F7] rounded-xl text-[14px] leading-5 tracking-[-0.21px] text-[#1B1B1B] placeholder-[#AEAEAE] focus:outline-none"
          />
          {errors.title && (
            <p className="text-red-500 text-xs mt-1">{errors.title}</p>
          )}
        </div>

        {/* Description */}
        <div className="mt-6">
          <div className="flex justify-between mb-2">
            <label className="text-[#666] text-[14px] leading-5 font-medium tracking-[-0.14px]">
              Description
            </label>
            <span className="text-xs text-gray-500">{descCount}/100</span>
          </div>
          <textarea
            value={description}
            onChange={(e: ChangeEvent<HTMLTextAreaElement>) => {
              const value = e.target.value;
              if (value.length <= 100) {
                setField("description", value);
                setDescCount(value.length);
              }
            }}
            placeholder="Please enter no more than 100 words"
            rows={4}
            className="w-full p-3 bg-[#F5F5F7] rounded-xl h-[88px] text-[14px] leading-5 tracking-[-0.21px] text-[#1B1B1B] placeholder-[#AEAEAE] focus:outline-none"
          />
          {errors.description && (
            <p className="text-red-500 text-xs mt-1">{errors.description}</p>
          )}
        </div>

        {/* Categories */}
        <CategoriesInput
          categories={categories}
          setField={setField}
          error={errors.categories}
        />

        {/* Submit Button */}
        <div className="w-full flex items-center justify-end mt-10">
          <button
            type="submit"
            disabled={!isValid}
            className={`px-6 py-3 text-white rounded-xl text-[16px] leading-6 tracking-[-0.16px] transition-colors duration-200 ease-in-out
              ${
                isValid
                  ? "bg-[#1B1B1B] hover:bg-[#000000]"
              : "bg-[rgba(6,132,249,0.16)] cursor-not-allowed"
              }`}
          >
            Publish
          </button>
        </div>
      </form>
    </div>
  );
}
