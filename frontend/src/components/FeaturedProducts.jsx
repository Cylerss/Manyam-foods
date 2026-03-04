import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ProductCard from "./ProductCard";

const FeaturedProducts = ({ featuredProducts }) => {
	const [currentIndex, setCurrentIndex] = useState(0);
	const [itemsPerPage, setItemsPerPage] = useState(4);

	useEffect(() => {
		const handleResize = () => {
			if (window.innerWidth < 640) setItemsPerPage(1);
			else if (window.innerWidth < 1024) setItemsPerPage(2);
			else if (window.innerWidth < 1280) setItemsPerPage(3);
			else setItemsPerPage(4);
		};

		handleResize();
		window.addEventListener("resize", handleResize);
		return () => window.removeEventListener("resize", handleResize);
	}, []);

	const nextSlide = () => {
		setCurrentIndex((prevIndex) => prevIndex + itemsPerPage);
	};

	const prevSlide = () => {
		setCurrentIndex((prevIndex) => prevIndex - itemsPerPage);
	};

	const isStartDisabled = currentIndex === 0;
	const isEndDisabled = currentIndex >= featuredProducts.length - itemsPerPage;

	return (
		<div className='py-8 mb-10'>
			<div className='max-w-[1200px] mx-auto'>
				<div className='flex justify-between items-center mb-[30px] flex-wrap gap-[10px]'>
					<h2 className='text-[clamp(1.5rem,3vw,2rem)] font-extrabold text-dark-text'>Featured Products</h2>
				</div>
				<div className='relative'>
					<div className='overflow-hidden rounded-[20px] p-2 -m-2'>
						<div
							className='flex transition-transform duration-500 ease-out'
							style={{ transform: `translateX(-${currentIndex * (100 / itemsPerPage)}%)` }}
						>
							{featuredProducts?.map((product) => (
								<div key={product._id} className='w-full sm:w-1/2 lg:w-1/3 xl:w-1/4 flex-shrink-0 px-3'>
									<ProductCard product={product} />
								</div>
							))}
						</div>
					</div>
					<button
						onClick={prevSlide}
						disabled={isStartDisabled}
						className={`absolute top-1/2 -left-4 md:-left-6 transform -translate-y-1/2 p-2 rounded-full transition-colors duration-300 z-10 shadow-md border border-border-color ${isStartDisabled ? "bg-gray-100 text-gray-400 cursor-not-allowed hidden" : "bg-white text-dark-text hover:bg-gray-50 hover:border-primary-green"
							}`}
					>
						<ChevronLeft className='w-6 h-6' />
					</button>

					<button
						onClick={nextSlide}
						disabled={isEndDisabled}
						className={`absolute top-1/2 -right-4 md:-right-6 transform -translate-y-1/2 p-2 rounded-full transition-colors duration-300 z-10 shadow-md border border-border-color ${isEndDisabled ? "bg-gray-100 text-gray-400 cursor-not-allowed hidden" : "bg-white text-dark-text hover:bg-gray-50 hover:border-primary-green"
							}`}
					>
						<ChevronRight className='w-6 h-6' />
					</button>
				</div>
			</div>
		</div>
	);
};
export default FeaturedProducts;
