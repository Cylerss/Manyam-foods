import { Link } from "react-router-dom";

const CategoryItem = ({ category }) => {
	return (
		<div className='relative overflow-hidden h-72 w-full rounded-[24px] group'>
			<Link to={"/category" + category.href}>
				<div className='w-full h-full cursor-pointer relative'>
					<div className='absolute inset-0 bg-gradient-to-t from-black/70 to-transparent z-10' />
					<img
						src={category.imageUrl}
						alt={category.name}
						className='w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110'
						loading='lazy'
					/>
					<div className='absolute bottom-0 left-0 right-0 p-6 z-20 flex flex-col items-center justify-center text-center'>
						<h3 className='text-white text-2xl font-bold mb-1'>{category.name}</h3>
						<p className='text-gray-200 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300'>Explore {category.name}</p>
					</div>
				</div>
			</Link>
		</div>
	);
};

export default CategoryItem;
