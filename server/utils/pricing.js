export const calculateItemPrice = (item) => {
  const base = item.price * item.quantity;

  if (!item.discount) return base;

  if (item.discount.type === "PERCENT") {
    return base - (base * item.discount.value) / 100;
  }

  if (item.discount.type === "FLAT") {
    return Math.max(0, base - item.discount.value);
  }

  return base;
};

export const applyCoupon = (subtotal, coupon) => {
  if (!coupon) return { discount: 0, total: subtotal };

  let discount = 0;

  if (coupon.type === "PERCENT") {
    discount = (subtotal * coupon.value) / 100;

    if (coupon.maxDiscount) {
      discount = Math.min(discount, coupon.maxDiscount);
    }
  }

  if (coupon.type === "FLAT") {
    discount = coupon.value;
  }

  return {
    discount,
    total: Math.max(0, subtotal - discount),
  };
};