import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import banners from "../../assets/data/banners";

function BannerSlider() {
  return (
    <section className="max-w-7xl mx-auto px-6 mt-8">

      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{
          delay: 3000,
        }}
        loop
        pagination={{
          clickable: true,
        }}
      >

        {banners.map((banner) => (

          <SwiperSlide key={banner.id}>

            <div
              className={`bg-gradient-to-r ${banner.bg} rounded-3xl p-12 text-white h-72 flex flex-col justify-center`}
            >

              <h2 className="text-5xl font-bold">
                {banner.title}
              </h2>

              <p className="text-xl mt-4">
                {banner.subtitle}
              </p>

              <button className="bg-white text-black mt-8 px-8 py-3 rounded-xl w-fit font-semibold">
                {banner.button}
              </button>

            </div>

          </SwiperSlide>

        ))}

      </Swiper>

    </section>
  );
}

export default BannerSlider;