import { EmptyState } from "@/components/ui/empty-state";

export function CartEmptyState() {
  return (
    <EmptyState
      title="Gio hang dang trong"
      description="Sau khi them san pham, gio hang se hien line item, summary, shipping fee du kien va CTA sang checkout."
      actionLabel="Quay lai mua hang"
      actionHref="/products"
    />
  );
}
