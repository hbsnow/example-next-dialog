"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ProductDetails } from "@/features/products/components/product-details";
import { products } from "@/features/products/data";

export function ProductDialog() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const productId = Number(searchParams.get("id"));
  const product = products.find((p) => p.id === productId);

  return (
    <Dialog
      open={!!product}
      onOpenChange={(open) => {
        if (!open) {
          router.replace(pathname);
        }
      }}
    >
      <DialogContent
        className="sm:max-w-2xl lg:max-w-4xl"
        aria-describedby={undefined}
      >
        {product ? (
          <ProductDetails
            productTitle={
              <DialogHeader>
                <DialogTitle className="mb-2 text-2xl font-medium">
                  {product.name}
                </DialogTitle>
              </DialogHeader>
            }
            product={product}
          />
        ) : (
          "loading"
        )}
      </DialogContent>
    </Dialog>
  );
}
