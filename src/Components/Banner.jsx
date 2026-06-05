import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const Banner = () => {
  return (
    <Swiper
      modules={[Autoplay, Pagination, Navigation]}
      spaceBetween={0}
      slidesPerView={1}
      autoplay={{
        delay: 3000,
        disableOnInteraction: false,
      }}
      pagination={{ clickable: true }}
      navigation
      loop={true}
    >
      {/* Slide 1 */}
      <SwiperSlide>
        <div
          className="h-[600px] bg-cover bg-center flex items-center justify-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600585154526-990dced4db0d')",
          }}
        >
          <div className="bg-black/60 p-10 rounded-xl text-center text-white">
            <h1 className="text-5xl font-bold mb-4">
              Luxury Living Redefined
            </h1>

            <p className="text-lg">
              Explore premium estates and modern homes.
            </p>
          </div>
        </div>
      </SwiperSlide>

      {/* Slide 2 */}
      <SwiperSlide>
        <div
          className="h-[600px] bg-cover bg-center flex items-center justify-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1613977257363-707ba9348227')",
          }}
        >
          <div className="bg-black/60 p-10 rounded-xl text-center text-white">
            <h1 className="text-5xl font-bold mb-4">
              Discover Dream Estates
            </h1>

            <p className="text-lg">
              Find luxury properties around the world.
            </p>
          </div>
        </div>
      </SwiperSlide>

      {/* Slide 3 */}
      <SwiperSlide>
        <div
          className="h-[600px] bg-cover bg-center flex items-center justify-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1568605114967-8130f3a36994')",
          }}
        >
          <div className="bg-black/60 p-10 rounded-xl text-center text-white">
            <h1 className="text-5xl font-bold mb-4">
              Elegant & Modern Spaces
            </h1>

            <p className="text-lg">
              Experience comfort, style and luxury.
            </p>
          </div>
        </div>
      </SwiperSlide>
    </Swiper>
  );
};

export default Banner;
