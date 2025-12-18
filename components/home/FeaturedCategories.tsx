// "use client";
// import Link from "next/link";
// import { useCategories } from "@/context/CategoriesContext";
// import Slider from "react-slick";
// import { useEffect, useState } from "react";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";

// export default function FeaturedCategories() {
//   const { categories }: any = useCategories();

//   // const categories: any = [
//   //   {
//   //     id: 201,
//   //     name: "Prime Products",
//   //     vendor: 64,
//   //     parent: null,
//   //     depth: 1,
//   //     description: "Prime Products",
//   //     image: "https://ecomapi.ftdigitalsolutions.org/media/1_96666129.jpg",
//   //     created_at: "2025-05-28T10:08:43.236592",
//   //     created_by: "vendor",
//   //     updated_at: "2025-05-28T14:03:05.833221",
//   //     updated_by: "vendor9",
//   //     deleted_at: null,
//   //     deleted_by: null,
//   //     delete_status: false,
//   //   },
//   //   {
//   //     id: 199,
//   //     name: "Kids Varients",
//   //     vendor: 64,
//   //     parent: null,
//   //     depth: 2,
//   //     description: "Kids Varients",
//   //     image: "https://ecomapi.ftdigitalsolutions.org/media/1_22668600.jpg",
//   //     created_at: "2025-05-27T18:31:36.034601",
//   //     created_by: "vendor",
//   //     updated_at: null,
//   //     updated_by: null,
//   //     deleted_at: null,
//   //     deleted_by: null,
//   //     delete_status: false,
//   //   },
//   //   {
//   //     id: 200,
//   //     name: "Peculiar Honey",
//   //     vendor: 64,
//   //     parent: null,
//   //     depth: 3,
//   //     description: "Peculiar Honey",
//   //     image: "https://ecomapi.ftdigitalsolutions.org/media/1_98620615.jpg",
//   //     created_at: "2025-05-27T18:34:29.610695",
//   //     created_by: "vendor",
//   //     updated_at: null,
//   //     updated_by: null,
//   //     deleted_at: null,
//   //     deleted_by: null,
//   //     delete_status: false,
//   //   },

//   //   {
//   //     id: 198,
//   //     name: "Exotic Cookies",
//   //     vendor: 64,
//   //     parent: null,
//   //     depth: 1,
//   //     description: "exotic",
//   //     image: "https://ecomapi.ftdigitalsolutions.org/media/almond_nutty_biscuit_1(1)_51003681.jpg",
//   //     created_at: "2025-05-27T18:29:16.028855",
//   //     created_by: "vendor",
//   //     updated_at: null,
//   //     updated_by: null,
//   //     deleted_at: null,
//   //     deleted_by: null,
//   //     delete_status: false,
//   //   },
//   //   {
//   //     id: 206,
//   //     name: "Wellness Cookies",
//   //     vendor: 64,
//   //     parent: null,
//   //     depth: 0,
//   //     description: "Wellness Cookies",
//   //     image: "https://ecomapi.ftdigitalsolutions.org/media/Kambu_cookies1(1)_10708987.jpg",
//   //     created_at: "2025-05-28T16:11:12.404120",
//   //     created_by: "vendor",
//   //     updated_at: null,
//   //     updated_by: null,
//   //     deleted_at: null,
//   //     deleted_by: null,
//   //     delete_status: false,
//   //   },
//   //   {
//   //     id: 203,
//   //     name: "Jaggery Millet Bites",
//   //     vendor: 64,
//   //     parent: null,
//   //     depth: 10,
//   //     description: "Jaggery Millet Bites",
//   //     image: "https://ecomapi.ftdigitalsolutions.org/media/Cashew_choco1(1)_59402174.jpg",
//   //     created_at: "2025-05-28T10:13:51.797321",
//   //     created_by: "vendor",
//   //     updated_at: null,
//   //     updated_by: null,
//   //     deleted_at: null,
//   //     deleted_by: null,
//   //     delete_status: false,
//   //   },
//   //   {
//   //     id: 207,
//   //     name: "Spicey Millet Bites",
//   //     vendor: 64,
//   //     parent: null,
//   //     depth: 0,
//   //     description: "Spicey Millet Bites",
//   //     image: "https://ecomapi.ftdigitalsolutions.org/media/Samai_cheese_1(1)_53539728.jpg",
//   //     created_at: "2025-05-28T18:08:03.133901",
//   //     created_by: "vendor",
//   //     updated_at: null,
//   //     updated_by: null,
//   //     deleted_at: null,
//   //     deleted_by: null,
//   //     delete_status: false,
//   //   },
//   //   {
//   //     id: 208,
//   //     name: "Millet muselis",
//   //     vendor: 64,
//   //     parent: null,
//   //     depth: 0,
//   //     description: "Millet muselis",
//   //     image: "https://ecomapi.ftdigitalsolutions.org/media/1_31006638.jpg",
//   //     created_at: "2025-05-29T11:34:34.978881",
//   //     created_by: "vendor",
//   //     updated_at: null,
//   //     updated_by: null,
//   //     deleted_at: null,
//   //     deleted_by: null,
//   //     delete_status: false,
//   //   },
//   //   {
//   //     id: 209,
//   //     name: "Millet Pancakes",
//   //     vendor: 64,
//   //     parent: null,
//   //     depth: 0,
//   //     description: "Millet Pancakes",
//   //     image: "https://ecomapi.ftdigitalsolutions.org/media/1_28618906.jpg",
//   //     created_at: "2025-05-29T11:41:20.342842",
//   //     created_by: "vendor",
//   //     updated_at: null,
//   //     updated_by: null,
//   //     deleted_at: null,
//   //     deleted_by: null,
//   //     delete_status: false,
//   //   },
//   //   {
//   //     id: 205,
//   //     name: "Aesthetic Chikkies",
//   //     vendor: 64,
//   //     parent: null,
//   //     depth: 0,
//   //     description: "Aesthetic Chikkies",
//   //     image: "https://ecomapi.ftdigitalsolutions.org/media/1_56217816.jpg",
//   //     created_at: "2025-05-28T16:07:59.968172",
//   //     created_by: "vendor",
//   //     updated_at: null,
//   //     updated_by: null,
//   //     deleted_at: null,
//   //     deleted_by: null,
//   //     delete_status: false,
//   //   },
//   //   {
//   //     id: 202,
//   //     name: "Whole Millet Rusk",
//   //     vendor: 64,
//   //     parent: null,
//   //     depth: 1,
//   //     description: "Whole Millet Rusk",
//   //     image: "https://ecomapi.ftdigitalsolutions.org/media/Product_32_36652821.jpg",
//   //     created_at: "2025-05-28T10:10:25.177446",
//   //     created_by: "vendor",
//   //     updated_at: null,
//   //     updated_by: null,
//   //     deleted_at: null,
//   //     deleted_by: null,
//   //     delete_status: false,
//   //   }
//   // ]

//   const [slidesToShow, setSlidesToShow] = useState(5);

//   useEffect(() => {
//     const updateSlidesToShow = () => {
//       const width = window.innerWidth;
//       if (width < 640) {
//         setSlidesToShow(1);
//       } else if (width < 768) {
//         setSlidesToShow(2);
//       } else if (width < 1024) {
//         setSlidesToShow(3);
//       } else if (width < 1280) {
//         setSlidesToShow(4);
//       } else {
//         setSlidesToShow(5);
//       }
//     };

//     updateSlidesToShow();
//     window.addEventListener("resize", updateSlidesToShow);
//     return () => window.removeEventListener("resize", updateSlidesToShow);
//   }, []);

//   const settings = {
//     dots: true,
//     infinite: true,
//     speed: 800,
//     slidesToShow,
//     slidesToScroll: 1,
//     autoplay: true,
//     autoplaySpeed: 2000,
//     pauseOnHover: true,
//     arrows: false,
//     loop: true,
//   };

//   return (
//     <section className="py-10 bg-catBgImage">
//       <div className="container mx-auto px-4">
//         <div className="text-center mb-8">
//           <h2 className="text-2xl sm:text-3xl font-bold mb-4">Shop by Category</h2>
//           <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base">
//             Explore our range of sustainable, eco-friendly products organized into easy-to-browse categories.
//           </p>
//         </div>

//         <Slider {...settings}>
//           {categories?.data?.map((category: any) => (
//             <div key={category.id} className="px-2">
//               <Link
//                 href={`/categories/${category.id}`}
//                 className="block group flex flex-col items-center text-center p-4 rounded-xl transition-all duration-300"
//               >
//                 <div className="w-full max-w-[12rem] aspect-square mb-4 overflow-hidden rounded-full mx-auto">
//                   <img
//                     src={
//                       category.image ||
//                       "https://www.archanaskitchen.com/images/archanaskitchen/Dessert_Cookies/Indian_Spicy_Masala_Cookie_Recipe_Khara_Biscuit-1.jpg"
//                     }
//                     alt={category.name}
//                     className="w-full h-full object-cover"
//                   />
//                 </div>
//                 <h3 className="text-base sm:text-lg font-semibold text-gray-900">
//                   {category.name}
//                 </h3>
//               </Link>
//             </div>
//           ))}
//         </Slider>

//         <div className="text-center mt-10 sm:mt-12">
//           <Link
//             href="/categories"
//             className="inline-flex items-center text-[#d5a773] font-medium hover:underline text-sm sm:text-base"
//           >
//             View All Categories
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               className="h-5 w-5 ml-1"
//               viewBox="0 0 20 20"
//               fill="currentColor"
//             >
//               <path
//                 fillRule="evenodd"
//                 d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
//                 clipRule="evenodd"
//               />
//             </svg>
//           </Link>
//         </div>
//       </div>
//     </section>
//   );
// }


"use client";
import Link from "next/link";
import { useCategories } from "@/context/CategoriesContext";

export default function FeaturedCategories() {
  const { categories }: any = useCategories();

  // Example fallback image (if no category image)
  const fallbackImage =
    "https://www.archanaskitchen.com/images/archanaskitchen/Dessert_Cookies/Indian_Spicy_Masala_Cookie_Recipe_Khara_Biscuit-1.jpg";

  return (
    <section className="py-10 bg-catBgImage">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            Shop by Category
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base">
            Explore our range of sustainable, eco-friendly products organized
            into easy-to-browse categories.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {categories?.data?.slice(0, 2)?.map((category: any) => (
            <Link
              key={category.id}
              href={`/categories/${category.id}`}
              className="group flex flex-col items-center text-center p-6 rounded-xl bg-white/50 shadow-md hover:shadow-lg transition-all duration-300"
            >
              <div className="w-40 h-40 mb-4 overflow-hidden rounded-full border-4 border-[#d5a773]/20">
                <img
                  src={category.image || fallbackImage}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 group-hover:text-[#d5a773] transition-colors">
                {category.name}
              </h3>
            </Link>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-10 sm:mt-12">
          <Link
            href="/categories"
            className="inline-flex items-center text-[#d5a773] font-medium hover:underline text-sm sm:text-base"
          >
            View All Categories
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 ml-1"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
