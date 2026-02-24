import FeaturedProducts from "@/components/FeaturedProducts";
import MainSlider from "@/components/MainSlider";
import Loading from "@/src/Loading";
import Image from "next/image";
import { Suspense } from "react";

export default function Home() {
  return (
    
    <div>
      <div className='lg:flex hidden'>
        <div className='w-3/4'> <MainSlider/></div>
        <div className="w-1/4">
        <Image className="w-full h-[200px] object-cover " src={'/slider3.jpg'} alt="Slider 1" width={500} height={150} />
        <Image className="w-full h-[200px] object-cover " src={'/slider4.jpg'} alt="Slider 1" width={500} height={150} />
              
        </div>
      </div>
      <Suspense fallback={<Loading></Loading>}>
       
      <FeaturedProducts></FeaturedProducts>
    </Suspense>
    </div>

    
  );
}
