import { useEffect } from "react";
import CategoryItem from "../components/CategoryItem";
import { useProductStore } from "../stores/useProductStore";
import FeaturedProducts from "../components/FeaturedProducts";
import { Link } from "react-router-dom";

const categories = [
	{ href: "/turmeric", name: "Turmeric", imageUrl: "/images/turmeric.jpeg" },
	{ href: "/millet-crunch", name: "Millet Crunch", imageUrl: "/images/millet crunch.jpeg" },
	{ href: "/powder", name: "Powder", imageUrl: "/images/powder.jpeg" },
	{ href: "/golden", name: "Golden", imageUrl: "/images/golden.jpeg" },
];

const HomePage = () => {
	const { fetchFeaturedProducts, products, isLoading } = useProductStore();

	useEffect(() => {
		fetchFeaturedProducts();
	}, [fetchFeaturedProducts]);

	return (
		<div className='relative w-full bg-light-bg'>
			{/* HERO SECTION */}
			<section className='px-5 md:px-[8%] py-[60px] flex items-center justify-center pt-8'>
				<div className='flex flex-col md:flex-row items-center gap-[60px] max-w-[1200px] w-full'>
					<div className='flex-1 md:order-2 w-full'>
						<img src="/images/working lady.png" alt="Rural Woman Artisan" className='w-[85%] md:w-full mx-auto rounded-[30px] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.15)] animate-[heroFadeUp_0.9s_ease-out_0.1s_both] object-cover aspect-video md:aspect-[4/3]' />
					</div>
					<div className='flex-1 md:order-1 text-center md:text-left animate-[heroFadeUp_0.9s_ease-out_0.3s_both]'>
						<span className='inline-block bg-[#f0fdf4] text-[#22c55e] px-3 py-1 rounded-[10px] text-[0.7rem] font-bold tracking-[0.5px] border border-[#dcfce7]'>AUTHENTIC & PURE</span>
						<h1 className='text-[clamp(2rem,4vw,3.5rem)] leading-[1.1] my-5 font-[800] text-dark-text'>
							Empowering Farmers, <br /><span className='text-accent-orange'>Honoring Tradition</span>
						</h1>
						<p className='text-[1.05rem] text-gray-text mb-[35px] max-w-[480px] mx-auto md:mx-0'>
							Traditional products handcrafted by rural women artisans, bringing the essence of the farm directly to your plate.
						</p>
						<div className='flex flex-col sm:flex-row flex-wrap justify-center md:justify-start gap-[15px]'>
							<Link to="/products" className='bg-primary-green px-8 py-4 rounded-full text-black font-semibold shadow-[0_10px_15px_-3px_rgba(118,224,55,0.3)] whitespace-nowrap transition-all duration-250 hover:-translate-y-[2px] hover:shadow-[0_18px_28px_-4px_rgba(118,224,55,0.42)] cursor-pointer text-center w-full sm:w-auto'>
								Explore Our Products
							</Link>
							<a href="#impact-section" className='border border-gray-200 px-8 py-4 rounded-full text-dark-text font-semibold whitespace-nowrap hover:bg-gray-50 cursor-pointer text-center w-full sm:w-auto'>
								Our Impact Story
							</a>
						</div>
					</div>
				</div>
			</section>

			{/* PROMISE SECTION */}
			<section className='text-center px-5 md:px-[8%] py-[clamp(60px,8vw,100px)]'>
				<h2 className='text-[clamp(1.6rem,3vw,2.2rem)] font-extrabold mb-[15px] text-dark-text'>Our Promise: From Farm to Plate</h2>
				<p className='text-gray-text mb-[60px] max-w-[600px] mx-auto text-[1rem]'>
					We preserve traditional wisdom through sustainable and healthy processing methods that respect the earth.
				</p>
				<div className='grid grid-cols-1 md:grid-cols-3 gap-[25px] max-w-[1200px] mx-auto'>
					{/* Card 1 */}
					<div className='bg-card-bg p-6 md:p-[clamp(30px,4vw,50px)_30px] rounded-[24px] transition-all duration-300 hover:-translate-y-[5px] hover:shadow-[0_20px_25px_-5px_rgba(0,0,0,0.05)] flex flex-row md:flex-col items-center text-left md:text-center gap-4 md:gap-0'>
						<div className='w-[50px] h-[50px] md:mb-[25px] flex items-center justify-center shrink-0'>
							<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#76e037" strokeWidth="2"><circle cx="12" cy="12" r="5" /><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" /></svg>
						</div>
						<div>
							<h3 className='text-[1.2rem] mb-[5px] md:mb-[15px] font-bold text-dark-text'>Solar Drying</h3>
							<p className='text-[0.9rem] text-gray-text max-w-full md:max-w-[250px]'>Harnessing the sun to lock in nutrients naturally without artificial preservatives.</p>
						</div>
					</div>
					{/* Card 2 */}
					<div className='bg-card-bg p-6 md:p-[clamp(30px,4vw,50px)_30px] rounded-[24px] transition-all duration-300 hover:-translate-y-[5px] hover:shadow-[0_20px_25px_-5px_rgba(0,0,0,0.05)] flex flex-row md:flex-col items-center text-left md:text-center gap-4 md:gap-0'>
						<div className='w-[50px] h-[50px] md:mb-[25px] flex items-center justify-center shrink-0'>
							<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#76e037" strokeWidth="2"><path d="M12 3v18M3 12h18M5 5l14 14M19 5L5 14" /></svg>
						</div>
						<div>
							<h3 className='text-[1.2rem] mb-[5px] md:mb-[15px] font-bold text-dark-text'>Stone Grinding</h3>
							<p className='text-[0.9rem] text-gray-text max-w-full md:max-w-[250px]'>Cold-pressed and ground using traditional stone mills to retain essential oils and minerals.</p>
						</div>
					</div>
					{/* Card 3 */}
					<div className='bg-card-bg p-6 md:p-[clamp(30px,4vw,50px)_30px] rounded-[24px] transition-all duration-300 hover:-translate-y-[5px] hover:shadow-[0_20px_25px_-5px_rgba(0,0,0,0.05)] flex flex-row md:flex-col items-center text-left md:text-center gap-4 md:gap-0'>
						<div className='w-[50px] h-[50px] md:mb-[25px] flex items-center justify-center shrink-0'>
							<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#76e037" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18M9 21V9" /></svg>
						</div>
						<div>
							<h3 className='text-[1.2rem] mb-[5px] md:mb-[15px] font-bold text-dark-text'>Small-Batch</h3>
							<p className='text-[0.9rem] text-gray-text max-w-full md:max-w-[250px]'>Ensuring quality, hygiene, and absolute freshness in every single jar crafted by hand.</p>
						</div>
					</div>
				</div>
			</section>

			{/* MAIN LISTINGS - CATEGORIES & FEATURED */}
			<div className='max-w-[1200px] mx-auto px-[5%] py-[clamp(40px,6vw,80px)]' id="products-section">
				<div className='flex justify-between items-center mb-[30px] flex-wrap gap-[10px]'>
					<h2 className='text-[clamp(1.5rem,3vw,2rem)] font-extrabold text-dark-text'>Shop By Category</h2>
				</div>
				<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[22px] mb-[clamp(50px,8vw,100px)]'>
					{categories.map((category) => (
						<CategoryItem category={category} key={category.name} />
					))}
				</div>

				{!isLoading && products.length > 0 && <FeaturedProducts featuredProducts={products} />}

				{/* ABOUT / IMPACT */}
				<section className='bg-light-cream rounded-[40px] p-[clamp(40px,6vw,80px)_5%] flex flex-col md:flex-row items-center gap-[60px]' id="impact-section">
					<div className='flex-1 relative pb-[40px] md:pb-0'>
						<img src="/images/crop lady.jpg" alt="Woman in field" className='w-full rounded-[30px] shadow-sm object-cover aspect-video md:aspect-[4/3]' />
						<div className='absolute bottom-0 right-[-15px] bg-white p-[20px_30px] rounded-[20px] flex gap-[30px] shadow-[0_20px_40px_rgba(0,0,0,0.1)]'>
							<div className='text-center'>
								<span className='block text-[clamp(1.3rem,2.5vw,1.8rem)] font-extrabold text-accent-orange'>500+</span>
								<span className='text-[0.62rem] font-bold text-gray-text uppercase tracking-[1px]'>Women Artisans</span>
							</div>
							<div className='text-center'>
								<span className='block text-[clamp(1.3rem,2.5vw,1.8rem)] font-extrabold text-accent-orange'>20+</span>
								<span className='text-[0.62rem] font-bold text-gray-text uppercase tracking-[1px]'>Village Farms</span>
							</div>
						</div>
					</div>
					<div className='flex-1'>
						<h2 className='text-[clamp(1.8rem,3vw,2.8rem)] leading-[1.2] mb-[25px] font-extrabold text-dark-text'>Empowering Rural Communities Through Every Bite</h2>
						<p className='text-gray-text mb-[20px] text-[1rem]'>
							Mayam Foods was born from a desire to bridge the gap between rural farmers and your dining table. By partnering directly with local women's cooperatives, we ensure fair wages and sustainable growth for the heart of our agriculture.
						</p>
						<p className='text-gray-text mb-[20px] text-[1rem] hidden md:block'>
							Our journey started in the tribal heartlands, where we discovered traditional recipes passed down for generations. Today, we bring those nutrient-rich secrets to the modern world while preserving the social fabric of the countryside.
						</p>
					</div>
				</section>
			</div>

			{/* TESTIMONIALS */}
			<div className='max-w-[1200px] mx-auto px-[5%] pb-[clamp(50px,8vw,100px)]'>
				<h2 className='text-center text-[clamp(1.5rem,3vw,2.2rem)] font-[800] mb-[50px] text-dark-text'>What Our Customers Say</h2>
				<div className='grid grid-cols-1 md:grid-cols-3 gap-[25px]'>
					{[
						{ name: "Anita Sharma", role: "Verified Buyer", img: "https://i.pravatar.cc/150?u=anita", quote: "The taste of the pickles took me back to my grandmother's home. You can really feel the quality and the love that goes into these small batches." },
						{ name: "Vikram Malhotra", role: "Healthy Living Advocate", img: "https://i.pravatar.cc/150?u=vikram", quote: "I've switched to Mayam's millets for my morning breakfast. It's energizing, healthy, and I love knowing that I'm supporting rural women with my purchase." },
						{ name: "Savitri G.", role: "Nutritionist", img: "https://i.pravatar.cc/150?u=savitri", quote: "Their turmeric powder has such a vibrant color and aroma, unlike anything from the supermarket. The stone-grinding process clearly makes a huge difference." }
					].map((t, idx) => (
						<div key={idx} className='bg-white p-[clamp(25px,4vw,40px)] rounded-[20px] border border-[#f0f0f0] flex flex-col justify-between shadow-sm'>
							<div>
								<div className='text-star-color text-[1.2rem] mb-[20px]'>★★★★★</div>
								<p className='italic text-gray-text mb-[30px] leading-[1.65] text-[0.95rem]'>"{t.quote}"</p>
							</div>
							<div className='flex items-center gap-[15px]'>
								<img src={t.img} alt={t.name} className='w-[45px] h-[45px] rounded-full object-cover shrink-0' />
								<div>
									<h4 className='text-[0.95rem] font-bold text-dark-text'>{t.name}</h4>
									<p className='text-[0.8rem] text-[#999]'>{t.role}</p>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);
};

export default HomePage;
