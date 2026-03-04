import React from 'react';

const OurStoryPage = () => {
  return (
    <div className='relative w-full bg-light-bg'>
      {/* HERO SECTION */}
      <section className='bg-light-cream py-[clamp(40px,6vw,80px)] px-[5%] text-center'>
        <p className='text-accent-orange font-bold uppercase tracking-[2px] text-[0.85rem] mb-2'>Honoring Tradition</p>
        <h1 className='text-[clamp(2.2rem,5vw,3.5rem)] font-extrabold text-dark-text mb-[15px]'>Our Story</h1>
      </section>

      <div className='max-w-[1100px] mx-auto py-[clamp(40px,6vw,60px)] px-[5%]'>
        {/* STORY SECTION 1 */}
        <div className='flex flex-col md:flex-row items-center gap-[clamp(30px,5vw,60px)] mb-[clamp(50px,8vw,80px)]'>
          <div className='flex-1 w-full'>
            <img src="/images/crop lady.jpg" alt="Our Roots" className='w-full rounded-[30px] shadow-[0_20px_40px_rgba(0,0,0,0.1)] object-cover' />
          </div>
          <div className='flex-[1.2] text-center md:text-left'>
            <h2 className='text-[2rem] font-extrabold text-dark-text mb-5'>Rooted in the Soil</h2>
            <p className='text-[1.05rem] text-gray-text mb-5'>
              Manyam Foods was born from a desire to bridge the gap between rural farmers and your dining table. We discovered traditional recipes passed down for generations in the tribal heartlands.
            </p>
            <p className='text-[1.05rem] text-gray-text mb-5'>
              Today, we bring those nutrient-rich secrets to the modern world while preserving the social fabric of the countryside.
            </p>
          </div>
        </div>

        {/* STORY SECTION 2 */}
        <div className='flex flex-col md:flex-row-reverse items-center gap-[clamp(30px,5vw,60px)] mb-[clamp(50px,8vw,80px)]'>
          <div className='flex-1 w-full'>
            <img src="/images/working lady.png" alt="Empowerment" className='w-full rounded-[30px] shadow-[0_20px_40px_rgba(0,0,0,0.1)] object-cover' />
          </div>
          <div className='flex-[1.2] text-center md:text-left'>
            <h2 className='text-[2rem] font-extrabold text-dark-text mb-5'>Empowering Communities</h2>
            <p className='text-[1.05rem] text-gray-text mb-5'>
              By partnering directly with local women's cooperatives, we ensure fair wages and sustainable growth for the heart of our agriculture.
            </p>
            <p className='text-[1.05rem] text-gray-text mb-5'>
              Every bite supports over 500+ women artisans across 20+ village farms, creating a cycle of empowerment and health.
            </p>
          </div>
        </div>
      </div>

      {/* VALUES SECTION */}
      <section className='bg-card-bg py-[60px] px-[8%] rounded-[40px] m-[20px_5%] text-center'>
        <h2 className='text-[2rem] font-extrabold text-dark-text mb-10'>The Manyam Way</h2>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-[30px] max-w-[1000px] mx-auto'>
          {/* Value 1 */}
          <div className='text-left md:text-center text-dark-text'>
            <h3 className='text-accent-orange text-[1.2rem] font-extrabold mb-3'>Solar Dried</h3>
            <p className='text-gray-text'>Harnessing the sun to lock in nutrients naturally without artificial preservatives.</p>
          </div>
          {/* Value 2 */}
          <div className='text-left md:text-center text-dark-text'>
            <h3 className='text-accent-orange text-[1.2rem] font-extrabold mb-3'>Stone Ground</h3>
            <p className='text-gray-text'>Cold-pressed using traditional stone mills to retain essential oils and minerals.</p>
          </div>
          {/* Value 3 */}
          <div className='text-left md:text-center text-dark-text'>
            <h3 className='text-accent-orange text-[1.2rem] font-extrabold mb-3'>Small Batch</h3>
            <p className='text-gray-text'>Ensuring quality, hygiene, and absolute freshness in every single jar crafted by hand.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default OurStoryPage;
