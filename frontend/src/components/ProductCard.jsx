import toast from "react-hot-toast";
import { ShoppingCart } from "lucide-react";
import { useUserStore } from "../stores/useUserStore";
import { useCartStore } from "../stores/useCartStore";

const ProductCard = ({ product }) => {
	const { user } = useUserStore();
	const { addToCart } = useCartStore();
	const handleAddToCart = () => {
		if (!user) {
			toast.error("Please login to add products to cart", { id: "login" });
			return;
		} else {
			// add to cart
			addToCart(product);
		}
	};

	return (
		<div className='bg-white rounded-[20px] overflow-hidden border-[1.5px] border-border-color transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_40px_rgba(0,0,0,0.11)] flex flex-col h-full'>
			<div className='relative aspect-square bg-card-bg overflow-hidden group-hover:scale-105 transition-transform duration-500'>
				<img className='w-full h-full object-cover transition-transform duration-500 hover:scale-105' src={product.image} alt={product.name} />
				<span className='absolute top-3 left-3 bg-primary-green text-black text-[0.63rem] font-bold px-2.5 py-[3px] rounded-full uppercase tracking-wider'>
					New
				</span>
			</div>

			<div className='p-4 flex flex-col gap-3 flex-1'>
				<h5 className='text-[0.97rem] font-bold leading-tight text-dark-text'>{product.name}</h5>
				<p className='text-[0.78rem] text-gray-text leading-relaxed line-clamp-2'>
					{product.description || "Authentic and pure product directly from the heart of agriculture."}
				</p>

				<div className='flex items-center gap-2 mt-auto'>
					<span className='text-[1.05rem] font-extrabold text-accent-orange whitespace-nowrap'>${product.price}</span>
				</div>

				<div className='flex items-center mt-2'>
					<button
						className='w-full flex items-center justify-center rounded-[10px] bg-dark-text px-3 py-[9px] text-center text-[0.8rem] font-bold text-white transition-all hover:bg-[#333] hover:-translate-y-[1px]'
						onClick={handleAddToCart}
					>
						<ShoppingCart size={14} className='mr-[5px]' />
						Add to cart
					</button>
				</div>
			</div>
		</div>
	);
};
export default ProductCard;
