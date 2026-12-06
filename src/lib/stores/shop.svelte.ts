import { browser } from '$app/env';
import { COURIERS, PRODUCTS, PROMO_CODES } from '../data/catalog';
import type {
  CartItem,
  CourierOption,
  OrderRecord,
  PaymentMethod,
  ProductCategory,
  UserAccount,
} from '../types';

const DEFAULT_CART: CartItem[] = [
  {
    id: 'kemeja-linen-pesisir::Biru Indigo::M',
    productId: 'kemeja-linen-pesisir',
    color: 'Biru Indigo',
    size: 'M',
    quantity: 1,
  },
  {
    id: 'celana-kulot-katun::Krem Oat::L',
    productId: 'celana-kulot-katun',
    color: 'Krem Oat',
    size: 'L',
    quantity: 1,
  },
];

const STORAGE_KEYS = {
  cart: 'ubel_cart_v1',
  promo: 'ubel_promo_v1',
  user: 'ubel_user_v1',
  order: 'ubel_last_order_v1',
  orderHistory: 'ubel_order_history_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  if (!browser) return fallback;
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

class ShopStore {
  activeCategory = $state<ProductCategory>('semua');
  catalogQuery = $state('');
  catalogSortKey = $state<'relevan' | 'terlaris' | 'termurah' | 'termahal'>('relevan');
  cart = $state<CartItem[]>(readStorage<CartItem[]>(STORAGE_KEYS.cart, DEFAULT_CART));
  promoCode = $state<string | null>(
    browser
      ? (() => {
          try {
            const raw = localStorage.getItem(STORAGE_KEYS.promo);
            if (raw !== null) return raw ? raw : null;
          } catch {
            // ignore
          }
          return 'LOKALHEMAT15';
        })()
      : 'LOKALHEMAT15'
  );
  selectedCourierId = $state<'jne' | 'sicepat'>('jne');
  paymentMethod = $state<PaymentMethod>('qris');
  user = $state<UserAccount | null>(readStorage<UserAccount | null>(STORAGE_KEYS.user, null));
  lastOrder = $state<OrderRecord | null>(readStorage<OrderRecord | null>(STORAGE_KEYS.order, null));
  orderHistory = $state<OrderRecord[]>(readStorage<OrderRecord[]>(STORAGE_KEYS.orderHistory, []));
  isSearchOpen = $state(false);
  isSizeGuideOpen = $state(false);
  isLiveChatOpen = $state(false);
  liveChatOpenedFromFooter = $state(false);
  toastMessage = $state<string | null>(null);
  toastShowCartLink = $state(false);

  private toastTimer: ReturnType<typeof setTimeout> | null = null;

  totalCartQuantity = $derived(this.cart.reduce((sum, item) => sum + item.quantity, 0));

  subtotal = $derived(
    this.cart.reduce((sum, item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      return sum + (product ? product.price * item.quantity : 0);
    }, 0)
  );

  discount = $derived.by(() => {
    if (!this.promoCode || this.subtotal === 0) return 0;
    const promo = PROMO_CODES[this.promoCode];
    if (!promo) return 0;
    return Math.min(promo.discount, this.subtotal);
  });

  selectedCourier: CourierOption = $derived(
    COURIERS.find((c) => c.id === this.selectedCourierId) ?? COURIERS[0]
  );

  total = $derived(
    this.subtotal === 0 ? 0 : Math.max(0, this.subtotal - this.discount + this.selectedCourier.price)
  );

  private persistCart() {
    if (!browser) return;
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(this.cart));
    } catch {
      // ignore
    }
  }

  private persistPromo() {
    if (!browser) return;
    try {
      localStorage.setItem(STORAGE_KEYS.promo, this.promoCode ?? '');
    } catch {
      // ignore
    }
  }

  private persistUser() {
    if (!browser) return;
    try {
      if (this.user) {
        localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(this.user));
      } else {
        localStorage.removeItem(STORAGE_KEYS.user);
      }
    } catch {
      // ignore
    }
  }

  updateUser(user: UserAccount) {
    this.user = user;
    this.persistUser();
  }

  private persistOrderHistory() {
    if (!browser) return;
    try {
      localStorage.setItem(STORAGE_KEYS.orderHistory, JSON.stringify(this.orderHistory));
    } catch {
      // ignore
    }
  }

  showToast(message: string, showCartLink = false) {
    this.toastMessage = message;
    this.toastShowCartLink = showCartLink;
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => {
      this.toastMessage = null;
      this.toastShowCartLink = false;
    }, 3200);
  }

  addToCart(productId: string, color: string, size: string, quantity: number) {
    const itemId = `${productId}::${color}::${size}`;
    const existing = this.cart.find((i) => i.id === itemId);
    if (existing) {
      this.cart = this.cart.map((i) =>
        i.id === itemId ? { ...i, quantity: i.quantity + quantity } : i
      );
    } else {
      this.cart = [...this.cart, { id: itemId, productId, color, size, quantity }];
    }
    this.persistCart();
    const product = PRODUCTS.find((p) => p.id === productId);
    this.showToast(`${product?.name ?? 'Produk'} (${size}) ditambahkan ke keranjang.`, true);
  }

  updateCartQuantity(itemId: string, delta: number) {
    this.cart = this.cart
      .map((item) =>
        item.id === itemId ? { ...item, quantity: item.quantity + delta } : item
      )
      .filter((item) => item.quantity > 0);
    this.persistCart();
  }

  removeCartItem(itemId: string) {
    this.cart = this.cart.filter((item) => item.id !== itemId);
    this.persistCart();
  }

  applyPromoCode(rawCode: string): { ok: boolean; message: string } {
    const code = rawCode.trim().toUpperCase();
    if (!code) {
      return { ok: false, message: 'Masukkan kode promo terlebih dahulu.' };
    }
    if (!PROMO_CODES[code]) {
      return {
        ok: false,
        message: 'Kode promo tidak ditemukan. Coba kode LOKALHEMAT15.',
      };
    }
    this.promoCode = code;
    this.persistPromo();
    return { ok: true, message: `Promo ${code} berhasil diterapkan.` };
  }

  removePromoCode() {
    this.promoCode = null;
    this.persistPromo();
  }

  loginWithEmail(email: string, name?: string) {
    const cleanEmail = email.trim();
    const derivedName =
      name?.trim() ||
      cleanEmail
        .split('@')[0]
        .replace(/[._-]/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase());
    this.user = {
      name: derivedName || 'restiandf',
      email: cleanEmail || 'restiandf@example.com',
      phone: '0812-8899-1122',
    };
    this.persistUser();
    this.showToast(`Selamat datang kembali, ${this.user.name.split(' ')[0]}!`);
  }

  loginWithGoogle() {
    this.user = {
      name: 'restiandf',
      email: 'restiandf@example.com',
      phone: '0812-8899-1122',
    };
    this.persistUser();
    this.showToast('Berhasil masuk dengan akun Google.');
  }

  logout() {
    this.user = null;
    this.persistUser();
    this.showToast('Kamu telah keluar dari akun.');
  }

  placeOrder(recipient: {
    name: string;
    whatsapp: string;
    address: string;
    city: string;
    postalCode: string;
  }): OrderRecord {
    const orderItems = this.cart
      .map((item) => {
        const product = PRODUCTS.find((p) => p.id === item.productId);
        if (!product) return null;
        return {
          productId: product.id,
          name: product.name,
          color: item.color,
          size: item.size,
          quantity: item.quantity,
          unitPrice: product.price,
          image: product.images[0]?.src ?? '',
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    const record: OrderRecord = {
      orderNumber: `SK-${new Date().getFullYear()}-${String(
        Math.floor(1000 + Math.random() * 9000)
      )}`,
      createdAt: new Date().toLocaleString('id-ID', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
      recipientName: recipient.name,
      whatsapp: recipient.whatsapp,
      address: recipient.address,
      city: recipient.city,
      postalCode: recipient.postalCode,
      courier: this.selectedCourier,
      paymentMethod: this.paymentMethod,
      items: orderItems,
      subtotal: this.subtotal,
      discount: this.discount,
      promoCode: this.promoCode,
      shippingCost: this.selectedCourier.price,
      total: this.total,
    };

    this.lastOrder = record;
    this.orderHistory = [record, ...this.orderHistory];
    this.persistOrderHistory();
    if (browser) {
      try {
        localStorage.setItem(STORAGE_KEYS.order, JSON.stringify(record));
      } catch {
        // ignore
      }
    }
    this.cart = [];
    this.persistCart();
    return record;
  }
}

export const shop = new ShopStore();
