"use client";
import ProductCard from '@/components/products/ProductCard';
import { useCartItem } from '@/context/CartItemContext';
import { useProducts } from '@/context/ProductsContext';

export default function BestSellers() {

  const { products, isAuthenticated, isLoading }: any = useProducts();
  const { cartItem }: any = useCartItem();

  const matchingProductsArray = products?.data?.map((product: any, index: number) => {
    const matchingCartItem = cartItem?.data?.find(
      (item: any) => item?.product === product?.id
    );

    if (matchingCartItem) {
      return {
        ...product,
        Aid: index,
        cartQty: matchingCartItem?.quantity,
        cartId: matchingCartItem.id,
      };
    }
    return product;
  });

  // Static best sellers array
  const bestSellers = [
    {
      id: 1,
      name: "Herbal Hair Oil - 100ml",
      price: 199,
      discount: 249,
      image_urls: "/img/pro.webp",
      description: "Nourishing herbal oil for healthy, shiny hair.",
    },
    {
      id: 2,
      name: "Coconut Hair Oil - 200ml",
      price: 299,
      discount: 349,
      image_urls: "/img/pro.webp",
      description: "Pure coconut oil to strengthen and condition hair.",
    },
    {
      id: 3,
      name: "Onion Hair Oil - 150ml",
      price: 249,
      discount: 299,
      image_urls: "/img/pro.webp",
      description: "Onion extract oil to promote hair growth.",
    },
    {
      id: 4,
      name: "Amla Hair Oil - 250ml",
      price: 349,
      discount: 399,
      image_urls: "/img/pro.webp",
      description: "Vitamin-rich amla oil for stronger roots and shine.",
    },
  ];

  return (
    <section className="py-20 bg-[#73D5CE]">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12">
          <div>
            <h2 className="text-3xl text-black font-bold mb-2">Our Best Sellers</h2>
            <p className="text-muted-foreground max-w-2xl text-white">
              Discover our most loved products that customers come back for again and again.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {matchingProductsArray?.slice(0, 4)?.map((product: any) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
