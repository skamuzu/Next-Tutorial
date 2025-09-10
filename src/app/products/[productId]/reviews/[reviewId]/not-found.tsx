"use client";
import { usePathname } from "next/navigation";
import path from "path";

const NotFound = () => {
  const pathname = usePathname();
  const productId = pathname.split("/")[2];
  const reviewId = pathname.split("/")[4];
  return (
    <div>
      <h2>Review {reviewId} not found for Product {productId}</h2>
    </div>
  );
};

export default NotFound;
