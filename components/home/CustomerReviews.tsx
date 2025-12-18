'use client'
import { Star } from 'lucide-react';
import { getReviews } from '@/lib/data';
import axios from 'axios';
import { useVendor } from '@/context/VendorContext';
import { useEffect, useState } from 'react';
import ApiUrls from '../../api-endpoints/ApiUrls';
import { formatDate } from '@/lib/utils';

export default function CustomerReviews() {
  // const reviews = getReviews();
  const { vendorId } = useVendor();
  const [reviews, setReviews] = useState<any[]>([]);

  // Static images array
  const staticImages = [
    "https://randomuser.me/api/portraits/women/44.jpg",
    "https://randomuser.me/api/portraits/men/32.jpg",
    "https://randomuser.me/api/portraits/women/68.jpg",
    "https://randomuser.me/api/portraits/men/55.jpg",
    "https://randomuser.me/api/portraits/women/12.jpg",
    "https://randomuser.me/api/portraits/men/41.jpg",
    "https://randomuser.me/api/portraits/women/70.jpg",
    "https://randomuser.me/api/portraits/men/85.jpg",
  ];

  console.log(reviews)

  const reviewsGetApi = async () => {
    try {
      const res = await axios.get(`${ApiUrls?.testimonial}?vendor_id=${vendorId}`);
      if (res.data?.testimonials) {
        const reviewsWithImages = res.data.testimonials.map((review: any, index: any) => ({
          ...review,
          img: staticImages[index % staticImages.length], 
        }));
        setReviews(reviewsWithImages);
      } else {
        console.warn('Unexpected API response:', res.data);
      }
    } catch (error) {
      console.log('Error fetching banners:', error);
    }
  };

  useEffect(() => {
    reviewsGetApi();
  }, [vendorId]);

  return (
    <section className="py-20 bg-cusBgImage">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">What Our Customers Say</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Hear from people who have made the switch to sustainable living with our products.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews?.slice(0, 4)?.map((review: any) => (
            <div
              key={review?.id}
              className="bg-white p-6 rounded-xl shadow-sm relative"
            >
              <div className="flex items-center mb-4">
                <img
                  src={review?.img}
                  alt={review?.title}
                  className="w-10 h-10 rounded-full mr-3"
                />
                <div>
                  <h4 className="font-medium">{review.title}</h4>
                  {/* <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${i < review.rating ? 'text-amber-500 fill-amber-500' : 'text-gray-300'}`}
                      />
                    ))}
                  </div> */}
                </div>
              </div>

              <p className="text-muted-foreground text-sm mb-2">{review?.description}</p>
              <p className="text-xs text-muted-foreground">{formatDate(review?.created_at)}</p>

              {/* <div className="absolute top-2 right-2 opacity-10">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9.17 14.83L14.83 9.17M14.83 14.83L9.17 9.17M12 22C17.5 22 22 17.5 22 12C22 6.5 17.5 2 12 2C6.5 2 2 6.5 2 12C2 17.5 6.5 22 12 22Z" stroke="#d5a773" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div> */}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}