"use client";

import { useCategories } from '@/context/CategoriesContext';
import { Leaf, Flower, Home, Utensils, Heart } from 'lucide-react';
import Link from 'next/link';

export default function CategoriesPage() {
  // const {  isAuthenticated, isLoading }: any = useCategories();

  const icons = {
    'Fruit': Leaf,
    'Flower': Flower,
    'Home': Home,
    'Utensils': Utensils,
    'Leaf': Leaf,
    'Heart': Heart
  };

  // const categories: any = [
  //   {
  //     id: 201,
  //     name: "Prime Products",
  //     vendor: 64,
  //     parent: null,
  //     depth: 1,
  //     description: "Prime Products",
  //     image: "https://ecomapi.ftdigitalsolutions.org/media/1_96666129.jpg",
  //     created_at: "2025-05-28T10:08:43.236592",
  //     created_by: "vendor",
  //     updated_at: "2025-05-28T14:03:05.833221",
  //     updated_by: "vendor9",
  //     deleted_at: null,
  //     deleted_by: null,
  //     delete_status: false,
  //   },
  //   {
  //     id: 199,
  //     name: "Kids Varients",
  //     vendor: 64,
  //     parent: null,
  //     depth: 2,
  //     description: "Kids Varients",
  //     image: "https://ecomapi.ftdigitalsolutions.org/media/1_22668600.jpg",
  //     created_at: "2025-05-27T18:31:36.034601",
  //     created_by: "vendor",
  //     updated_at: null,
  //     updated_by: null,
  //     deleted_at: null,
  //     deleted_by: null,
  //     delete_status: false,
  //   },
  //   {
  //     id: 200,
  //     name: "Peculiar Honey",
  //     vendor: 64,
  //     parent: null,
  //     depth: 3,
  //     description: "Peculiar Honey",
  //     image: "https://ecomapi.ftdigitalsolutions.org/media/1_98620615.jpg",
  //     created_at: "2025-05-27T18:34:29.610695",
  //     created_by: "vendor",
  //     updated_at: null,
  //     updated_by: null,
  //     deleted_at: null,
  //     deleted_by: null,
  //     delete_status: false,
  //   },

  //   {
  //     id: 198,
  //     name: "Exotic Cookies",
  //     vendor: 64,
  //     parent: null,
  //     depth: 1,
  //     description: "exotic",
  //     image: "https://ecomapi.ftdigitalsolutions.org/media/almond_nutty_biscuit_1(1)_51003681.jpg",
  //     created_at: "2025-05-27T18:29:16.028855",
  //     created_by: "vendor",
  //     updated_at: null,
  //     updated_by: null,
  //     deleted_at: null,
  //     deleted_by: null,
  //     delete_status: false,
  //   },
  //   {
  //     id: 206,
  //     name: "Wellness Cookies",
  //     vendor: 64,
  //     parent: null,
  //     depth: 0,
  //     description: "Wellness Cookies",
  //     image: "https://ecomapi.ftdigitalsolutions.org/media/Kambu_cookies1(1)_10708987.jpg",
  //     created_at: "2025-05-28T16:11:12.404120",
  //     created_by: "vendor",
  //     updated_at: null,
  //     updated_by: null,
  //     deleted_at: null,
  //     deleted_by: null,
  //     delete_status: false,
  //   },
  //   {
  //     id: 203,
  //     name: "Jaggery Millet Bites",
  //     vendor: 64,
  //     parent: null,
  //     depth: 10,
  //     description: "Jaggery Millet Bites",
  //     image: "https://ecomapi.ftdigitalsolutions.org/media/Cashew_choco1(1)_59402174.jpg",
  //     created_at: "2025-05-28T10:13:51.797321",
  //     created_by: "vendor",
  //     updated_at: null,
  //     updated_by: null,
  //     deleted_at: null,
  //     deleted_by: null,
  //     delete_status: false,
  //   },
  //   {
  //     id: 207,
  //     name: "Spicey Millet Bites",
  //     vendor: 64,
  //     parent: null,
  //     depth: 0,
  //     description: "Spicey Millet Bites",
  //     image: "https://ecomapi.ftdigitalsolutions.org/media/Samai_cheese_1(1)_53539728.jpg",
  //     created_at: "2025-05-28T18:08:03.133901",
  //     created_by: "vendor",
  //     updated_at: null,
  //     updated_by: null,
  //     deleted_at: null,
  //     deleted_by: null,
  //     delete_status: false,
  //   },
  //   {
  //     id: 208,
  //     name: "Millet muselis",
  //     vendor: 64,
  //     parent: null,
  //     depth: 0,
  //     description: "Millet muselis",
  //     image: "https://ecomapi.ftdigitalsolutions.org/media/1_31006638.jpg",
  //     created_at: "2025-05-29T11:34:34.978881",
  //     created_by: "vendor",
  //     updated_at: null,
  //     updated_by: null,
  //     deleted_at: null,
  //     deleted_by: null,
  //     delete_status: false,
  //   },
  //   {
  //     id: 209,
  //     name: "Millet Pancakes",
  //     vendor: 64,
  //     parent: null,
  //     depth: 0,
  //     description: "Millet Pancakes",
  //     image: "https://ecomapi.ftdigitalsolutions.org/media/1_28618906.jpg",
  //     created_at: "2025-05-29T11:41:20.342842",
  //     created_by: "vendor",
  //     updated_at: null,
  //     updated_by: null,
  //     deleted_at: null,
  //     deleted_by: null,
  //     delete_status: false,
  //   },
  //   {
  //     id: 205,
  //     name: "Aesthetic Chikkies",
  //     vendor: 64,
  //     parent: null,
  //     depth: 0,
  //     description: "Aesthetic Chikkies",
  //     image: "https://ecomapi.ftdigitalsolutions.org/media/1_56217816.jpg",
  //     created_at: "2025-05-28T16:07:59.968172",
  //     created_by: "vendor",
  //     updated_at: null,
  //     updated_by: null,
  //     deleted_at: null,
  //     deleted_by: null,
  //     delete_status: false,
  //   },
  //   {
  //     id: 202,
  //     name: "Whole Millet Rusk",
  //     vendor: 64,
  //     parent: null,
  //     depth: 1,
  //     description: "Whole Millet Rusk",
  //     image: "https://ecomapi.ftdigitalsolutions.org/media/Product_32_36652821.jpg",
  //     created_at: "2025-05-28T10:10:25.177446",
  //     created_by: "vendor",
  //     updated_at: null,
  //     updated_by: null,
  //     deleted_at: null,
  //     deleted_by: null,
  //     delete_status: false,
  //   }
  // ]

  const { isAuthenticated, isLoading, categories }: any = useCategories();
  console.log(categories?.data)

  return (
    <div className="bg-white">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold mb-4">Shop by Category</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Browse our collection of sustainable and eco-friendly products organized by category.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories?.data?.map((category: any) => {
            const IconComponent = icons[category.icon as keyof typeof icons] || Leaf;

            return (
              <Link
                href={`/categories/${category?.id}`}
                key={category?.id}
                className="group relative overflow-hidden rounded-xl bg-[#F8F7F2] transition-all duration-300 hover:shadow-lg"
              >
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={category?.image ? category?.image : "https://semantic-ui.com/images/wireframe/image.png"}
                    alt={category?.name ? category?.name : "Category"}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-70 transition-opacity group-hover:opacity-80" />

                <div className="absolute bottom-0 left-0 w-full p-6 text-white">
                  {/* <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-[#d5a773] transition-transform duration-300 group-hover:scale-110">
                    <IconComponent className="h-7 w-7" />
                  </div> */}
                  <h3 className="text-2xl font-bold mb-2 text-[#b8f89a]">{category?.name ? category?.name :'--'}</h3>
                  <p className="text-[#a5f97d]">{category?.description ? category?.description : '--'}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}