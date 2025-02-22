import { shared } from "use-broadcast-ts";
import { create } from "zustand";
import { persist } from "zustand/middleware";
interface X {
  id: string;
  username: string;
  update: (id: string, username: string) => void;
}
const initialState = {
  id: "",
  username: "",
};
export const useXAccount = create(
  shared(
    persist<X>(
      (set) => ({
        ...initialState,
        update: (id, username) => {
          set({
            id: id,
            username: username,
          });
        },
      }),
      {
        name: "x-account",
      }
    ),
    { name: "x-account" }
  )
);