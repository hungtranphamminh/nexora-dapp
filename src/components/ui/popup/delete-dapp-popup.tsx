import deleteIcon from "@/images/my-apps/delete.svg";
import Image from "next/image";
import { useDeleteStore } from "@/store/use-delete-store";
import { usePopupStore } from "@/store/use-popup-store";

export default function DeleteDappPopup() {
  const { title, setSuccess, reset } = useDeleteStore();
  const { close } = usePopupStore();

  return (
    <div className="w-full">
      <div className="flex items-center gap-2 w-full pb-6 border-b border-[#E1E4EA] text-[24px] font-semibold tracking-[-0.48px]">
        <Image src={deleteIcon} alt="Delete" />
        <div className="md:text-xl text-base">Delete {title}?</div>
      </div>
      <div className="mt-4 md:text-[16px] md:leading-6 text-base font-medium tracking-[-0.32px]">
        Are you sure you want to delete this dApp?
      </div>

      <div className="md:mt-10 mt-6 flex items-center justify-center gap-4 text-[16px] leading-6 tracking-[-0.16px] font-semibold">
        <button
          onClick={() => {
            reset();
            close();
          }}
          className="rounded-[160px] py-4 grow border border-[#E1E4EA]"
        >
          Cancel
        </button>

        <button
          onClick={() => {
            setSuccess();
            close();
          }}
          className="rounded-[160px] py-4 grow border border-[#E1E4EA] text-white bg-[#E93544]"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
