import { useAuth } from '../../lib/auth';
import { useOrders, useProducts } from '../../lib/mock/useMockData';

/**
 * Only this vendor's products and order items. The PHP API applies the same
 * vendor_id filter on the server; this is just the mock version.
 */
export function useVendorData() {
  const { user } = useAuth();
  const vendorId = user?.vendor_id ?? -1;
  const [allProducts, setProducts] = useProducts();
  const [allOrders, setOrders] = useOrders();

  const products = allProducts.filter((p) => p.vendor_id === vendorId);
  const lines = allOrders.flatMap((o) =>
    o.items.filter((it) => it.vendor_id === vendorId).map((it) => ({ ...it, order_number: o.order_number, customer_name: o.customer_name, city: o.city, created_at: o.created_at })),
  );

  return { vendorId, products, setProducts, lines, setOrders };
}

export type VendorLine = ReturnType<typeof useVendorData>['lines'][number];

/** Money counts once the item is paid and not cancelled or refunded. */
export const isEarned = (l: VendorLine) => ['paid', 'packed', 'shipped', 'delivered'].includes(l.status);
