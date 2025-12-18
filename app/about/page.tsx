// import { Button } from '@/components/ui/button';
// import Link from 'next/link';

// export default function AboutPage() {
//   return (
//     <div className="bg-white">
//       {/* Hero Section */}
//       {/* <div className="relative h-[80vh] min-h-[600px] w-full overflow-hidden">
//         <div
//           className="absolute inset-0 w-full h-full bg-cover bg-center bg-fixed"
//           style={{
//             backgroundImage: "url('img/la-about-us.jpg')",
//           }}
//         >
//           <div className="absolute inset-0 bg-black/40" />
//         </div> */}

//         {/* <div className="relative h-full max-w-7xl mx-auto px-4 flex items-center">
//           <div className="max-w-2xl">
//             <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
//               Our Story
//             </h1>
//             <p className="text-xl text-white/90">
//               Committed to sustainability, driven by passion
//             </p>
//           </div>
//         </div> */}
//       {/* </div> */}

//       {/* Mission Section */}
//       <div className="py-20 bg-[#F8F7F2]">
//         <div className="container mx-auto px-4">
//           <div className="max-w-3xl mx-auto text-center">
//             <span>
//               <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
//               <p className="text-lg text-muted-foreground mb-8">
//                 At Tribal Roots, we believe in a world where sustainable living is accessible to everyone.
//                 Our mission is to provide high-quality, eco-friendly products that make a positive impact
//                 on both our customers' lives and the environment.
//               </p>
//             </span>
//             <span>
//               <h2 className="text-3xl font-bold mb-6">Our Vision</h2>
//               <p className="text-lg text-muted-foreground mb-8">
//                To be Globally Impacting health and wellness enriching food company.
//               </p>
//             </span>
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
//               {[
//                 {
//                   title: "Integrity",
//                   description: "We stay true to our values by offering only products that align with ethical and sustainable practices."
//                 },
//                 {
//                   title: "Quality",
//                   description: "Our products are crafted or curated with premium materials and rigorous standards to ensure lasting satisfaction."
//                 },
//                 {
//                   title: "Relationship",
//                   description: "We value long-term connections—with our customers, partners, and the planet—fostering trust and shared purpose."
//                 },
//                 {
//                   title: "Excellence",
//                   description: "We consistently strive to exceed expectations through innovation, attention to detail, and outstanding service."
//                 }
//               ].map((value, index) => (
//                 <div key={index} className="text-center">
//                   <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
//                   <p className="text-muted-foreground">{value.description}</p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Team Section */}
//       {/* <div className="py-20 bg-[#F8F7F2]">
//         <div className="container mx-auto px-4">
//           <h2 className="text-3xl font-bold text-center mb-12">Meet Our Team</h2>
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//             {[
//               {
//                 name: "Sarah Johnson",
//                 role: "Founder & CEO",
//                 image: "https://media.licdn.com/dms/image/v2/D5603AQFMyF92QZ6Tcg/profile-displayphoto-shrink_200_200/B56ZYrM8ohH0Ac-/0/1744481537398?e=2147483647&v=beta&t=dpF6LUU_Wg5m8gzUblgUlF1tBJCAKAZdzPzEQUXJxQ4"
//               },
//               {
//                 name: "Michael Chen",
//                 role: "Head of Sustainability",
//                 image: "https://media.licdn.com/dms/image/v2/D5603AQFMyF92QZ6Tcg/profile-displayphoto-shrink_200_200/B56ZYrM8ohH0Ac-/0/1744481537398?e=2147483647&v=beta&t=dpF6LUU_Wg5m8gzUblgUlF1tBJCAKAZdzPzEQUXJxQ4"
//               },
//               {
//                 name: "Emma Rodriguez",
//                 role: "Product Curator",
//                 image: "https://media.licdn.com/dms/image/v2/D5603AQFMyF92QZ6Tcg/profile-displayphoto-shrink_200_200/B56ZYrM8ohH0Ac-/0/1744481537398?e=2147483647&v=beta&t=dpF6LUU_Wg5m8gzUblgUlF1tBJCAKAZdzPzEQUXJxQ4"
//               }
//             ].map((member, index) => (
//               <div key={index} className="text-center">
//                 <div className="relative w-48 h-48 mx-auto mb-4 overflow-hidden rounded-full">
//                   <img
//                     src={member.image}
//                     alt={member.name}
//                     className="w-full h-full object-cover"
//                   />
//                 </div>
//                 <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
//                 <p className="text-muted-foreground">{member.role}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div> */}

//       {/* CTA Section */}
//       <div className="py-20">
//         <div className="container mx-auto px-4">
//           <div className="max-w-3xl mx-auto text-center">
//             <h2 className="text-3xl font-bold mb-6">Join Our Mission</h2>
//             <p className="text-lg text-muted-foreground mb-8">
//               Ready to make a difference? Explore our range of sustainable products and join our community
//               of eco-conscious individuals making positive changes for our planet.
//             </p>
//             <Button asChild size="lg" className="bg-[#d5a773] hover:bg-[#b07634]">
//               <Link href="/products">
//                 Shop Our Products
//               </Link>
//             </Button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


'use client';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import React from 'react';

export default function AboutHairGrowthWater() {
  return (
    <div className="bg-white">
      {/* Header Section */}
      <section className="text-center py-16 bg-gradient-to-r from-[#d5a773] to-[#b07634] text-white">
        <h1 className="text-4xl font-bold mb-3">About Hair Growth Water</h1>
        <p className="text-lg">
          Nourishing your roots naturally with purity, strength, and tradition.
        </p>
      </section>

      {/* Our Story */}
      <section className="py-16 px-4 text-center bg-[#f9f9f7]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">Our Story</h2>
          <p className="text-gray-700 text-lg leading-relaxed">
            At <span className="font-semibold text-[#b07634]">TribalRoots</span>, we believe healthy hair
            begins with natural care. Our <span className="font-semibold">Hair Growth Water</span> is a
            herbal blend crafted using time-tested Ayurvedic ingredients that awaken roots, reduce
            hair fall, and boost growth — all without a drop of chemicals.
          </p>
        </div>
      </section>

      {/* What Makes Us Special */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-10">What Makes Hair Growth Water Special</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Natural Ingredients',
                desc: 'Infused with herbs like Bhringraj, Amla, and Aloe Vera to promote hair strength and shine.',
              },
              {
                title: 'No Chemicals',
                desc: 'Free from parabens, sulfates, and artificial fragrances — pure nature in every drop.',
              },
              {
                title: 'Visible Results',
                desc: 'Reduces hair fall, stimulates growth, and restores scalp balance with consistent use.',
              },
              {
                title: 'Traditionally Crafted',
                desc: 'Inspired by ancient Ayurvedic practices and handmade with care for every batch.',
              },
            ].map((item, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-all"
              >
                <h3 className="text-xl font-semibold text-[#b07634] mb-3">{item.title}</h3>
                <p className="text-gray-700">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who It's For */}
      <section className="py-16 px-4 bg-[#f9f9f7]">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-10">Who It's For</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              {
                title: 'Men & Women',
                desc: 'Perfect for anyone facing hair thinning or scalp dryness.',
              },
              {
                title: 'All Hair Types',
                desc: 'Works naturally with every hair texture — straight, wavy, or curly.',
              },
            ].map((item, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-all"
              >
                <h3 className="text-xl font-semibold text-[#b07634] mb-3">{item.title}</h3>
                <p className="text-gray-700">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center py-16 bg-gradient-to-r from-[#d5a773] to-[#b07634] text-white">
        <h2 className="text-3xl font-bold mb-4">Ready to Revive Your Hair Naturally?</h2>
        <p className="text-lg mb-8">
          Experience the power of herbs — healthier, stronger hair starts today.
        </p>
        <div className="flex justify-center gap-4">
          <Button
            asChild
            className="bg-white text-[#b07634] hover:bg-[#f5e4c3] font-semibold"
          >
            <Link href="/products">Shop Now</Link>
          </Button>
          <Button
            asChild
            className="bg-transparent border border-white hover:bg-white hover:text-[#b07634]"
          >
            <Link href="/contact">Contact Us</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
