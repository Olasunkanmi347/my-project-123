import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Heritage Laundry and Cleaning | Laundry & Dry Cleaning",
    template: "%s | Heritage Laundry and Cleaning",
  },
  description:
    "Professional laundry, dry cleaning, garment care, and pickup and delivery services.",
  keywords: [
    "laundry",
    "dry cleaning",
    "garment care",
    "pickup and delivery",
    "wedding gown cleaning",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
