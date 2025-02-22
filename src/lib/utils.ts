import { AppInfo } from "@/components/my-apps";
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const formatFileSize = (bytes: number): string => {
  if (bytes < 1024) return bytes + " bytes";
  else if (bytes < 1048576) return bytes / 1024 + "KB";
  else return bytes / 1048576 + "MB";
};


export function extractAppInfo(rawData: any[]): AppInfo[] {
  return rawData.map((app) => ({
    id: app.id,
    title: app.title || undefined,
    description: app.description || undefined,
    logo: app.logo || undefined,
    status: (app.status === "review" || app.status === "published")
      ? app.status
      : "draft",
    // Trim each category name to max 16 characters
    categories: app.categories.map((category: any) =>
      category.name ? category.name.slice(0, 16) : ""
    )
  }));
}

export function extractCategoryIds(categories: { id: number }[]): number[] {
  return categories.map(category => category.id);
}
