import { ShoppingCart, LogOut, Lock, UserPlus, LogIn } from "lucide-react";
import { Link } from "react-router-dom";
import { useUserStore } from "../stores/useUserStore";
import { useCartStore } from "../stores/useCartStore";
import { useState } from "react";

const Navbar = () => {
	const { user, logout } = useUserStore();
	const isAdmin = user?.role === "admin";
	const { cart } = useCartStore();
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	return (
		<>
			<header className='fixed top-0 left-0 right-0 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.08)] z-40 px-5 md:px-10 py-4 transition-all duration-300 flex justify-between items-center'>
				<Link to='/' className='flex items-center gap-2 text-xl md:text-2xl font-extrabold text-dark-text no-underline shrink-0'>
					<div className='w-6 h-6 bg-primary-green rounded-[4px] shrink-0'></div>
					Mayam Foods
				</Link>

				<nav className='hidden lg:flex items-center gap-8'>
					<Link to='/' className='text-dark-text text-[0.9rem] font-medium relative group'>
						Home
						<span className='absolute -bottom-[3px] left-0 w-0 h-[2px] bg-primary-green transition-all duration-300 group-hover:w-full rounded-sm'></span>
					</Link>
					<Link to='/products' className='text-dark-text text-[0.9rem] font-medium relative group'>
						Products
						<span className='absolute -bottom-[3px] left-0 w-0 h-[2px] bg-primary-green transition-all duration-300 group-hover:w-full rounded-sm'></span>
					</Link>
					<Link to='/' className='text-dark-text text-[0.9rem] font-medium relative group'>
						Support
						<span className='absolute -bottom-[3px] left-0 w-0 h-[2px] bg-primary-green transition-all duration-300 group-hover:w-full rounded-sm'></span>
					</Link>
					<Link to='/our-story' className='text-dark-text text-[0.9rem] font-medium relative group'>
						Our Story
						<span className='absolute -bottom-[3px] left-0 w-0 h-[2px] bg-primary-green transition-all duration-300 group-hover:w-full rounded-sm'></span>
					</Link>
				</nav>

				<div className='flex items-center gap-3'>
					{user && (
						<Link
							to='/cart'
							className='relative w-10 h-10 md:w-11 md:h-11 rounded-full border-2 border-border-color flex items-center justify-center text-dark-text hover:border-primary-green hover:bg-[#f0fdf4] transition-all duration-200 shrink-0'
						>
							<ShoppingCart size={19} />
							{cart.length > 0 && (
								<span className='absolute -top-[5px] -right-[5px] bg-accent-orange text-white text-[10px] font-extrabold min-w-[18px] h-[18px] rounded-full flex items-center justify-center border-2 border-white'>
									{cart.length}
								</span>
							)}
						</Link>
					)}

					<div className='hidden lg:flex items-center gap-2'>
						{isAdmin && (
							<Link
								className='bg-dark-text text-white px-4 py-2 rounded-full font-semibold text-sm transition transition-transform hover:-translate-y-[1px] flex items-center'
								to={"/secret-dashboard"}
							>
								<Lock className='inline-block mr-1' size={16} />
								Dashboard
							</Link>
						)}

						{user ? (
							<button
								className='border border-gray-200 text-dark-text px-4 py-2 rounded-full font-semibold text-sm whitespace-nowrap hidden md:flex items-center gap-2 hover:bg-gray-50 transition-all'
								onClick={logout}
							>
								<LogOut size={16} />
								Log Out
							</button>
						) : (
							<>
								<Link
									to={"/signup"}
									className='border border-gray-200 text-dark-text px-5 py-2 rounded-full font-semibold text-sm hover:bg-gray-50 flex items-center'
								>
									<UserPlus className='mr-1' size={16} />
									Sign Up
								</Link>
								<Link
									to={"/login"}
									className='bg-dark-text text-white px-5 py-2 rounded-full font-semibold text-sm hover:bg-[#333] transition-all flex items-center'
								>
									<LogIn className='mr-1' size={16} />
									Login
								</Link>
							</>
						)}

						<a
							href="https://wa.me/c/919391324411"
							target="_blank"
							rel="noopener noreferrer"
							className='bg-[#25D366] text-white px-6 py-[10px] rounded-full font-semibold text-sm hover:shadow-[0_10px_15px_-3px_rgba(37,211,102,0.3)] transition-all flex items-center whitespace-nowrap ml-2'
						>
							Shop On Whatsapp
						</a>
					</div>

					<button
						className='lg:hidden p-1 flex flex-col gap-[5px] border-none bg-transparent'
						onClick={() => setIsMenuOpen(!isMenuOpen)}
					>
						<span className={`block w-6 h-[2px] bg-dark-text rounded-sm transition-all ${isMenuOpen ? 'rotate-45 translate-y-[7px]' : ''}`}></span>
						<span className={`block w-6 h-[2px] bg-dark-text rounded-sm transition-all ${isMenuOpen ? 'opacity-0' : ''}`}></span>
						<span className={`block w-6 h-[2px] bg-dark-text rounded-sm transition-all ${isMenuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`}></span>
					</button>
				</div>
			</header>

			{/* Mobile Menu */}
			<div className={`fixed inset-0 bg-white z-[99] flex flex-col items-center justify-center gap-8 transition-transform duration-300 lg:hidden ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
				<button
					className='absolute top-6 right-6 text-3xl text-dark-text'
					onClick={() => setIsMenuOpen(false)}
				>
					&times;
				</button>
				<div className="flex flex-col items-center gap-6 overflow-y-auto w-full py-10 px-5">
					<a href='/#' onClick={() => setIsMenuOpen(false)} className='text-[1.5rem] font-extrabold text-dark-text'>Home</a>
					<Link to='/products' onClick={() => setIsMenuOpen(false)} className='text-[1.5rem] font-extrabold text-dark-text'>Products</Link>
					<Link to='/' onClick={() => setIsMenuOpen(false)} className='text-[1.5rem] font-extrabold text-dark-text'>Support</Link>
					<Link to='/our-story' onClick={() => setIsMenuOpen(false)} className='text-[1.5rem] font-extrabold text-dark-text'>Our Story</Link>

					{isAdmin && (
						<Link to='/secret-dashboard' onClick={() => setIsMenuOpen(false)} className='text-[1.5rem] font-extrabold text-dark-text mt-2'>Dashboard</Link>
					)}

					<a
						href="https://wa.me/c/919391324411"
						target="_blank"
						rel="noopener noreferrer"
						className='bg-[#25D366] px-10 py-[14px] rounded-full text-white font-bold text-[1rem] mt-4 shadow-[0_10px_15px_-3px_rgba(37,211,102,0.3)]'
						onClick={() => setIsMenuOpen(false)}
					>
						Shop On Whatsapp
					</a>

					{user ? (
						<button onClick={() => { logout(); setIsMenuOpen(false); }} className='border-2 border-border-color px-10 py-[14px] rounded-full text-dark-text font-bold text-[1rem] mt-2 w-full max-w-[250px]'>
							Log Out
						</button>
					) : (
						<div className="flex flex-col gap-4 mt-2 w-full max-w-[250px]">
							<Link to='/signup' onClick={() => setIsMenuOpen(false)} className='border-2 border-border-color py-[14px] rounded-full text-dark-text font-bold text-center text-[1rem]'>Sign Up</Link>
							<Link to='/login' onClick={() => setIsMenuOpen(false)} className='bg-dark-text py-[14px] rounded-full text-white font-bold text-center text-[1rem]'>Login</Link>
						</div>
					)}
				</div>
			</div>
		</>
	);
};

export default Navbar;
