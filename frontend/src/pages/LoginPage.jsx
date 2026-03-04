import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { LogIn, Mail, Lock, ArrowRight, Loader } from "lucide-react";
import { useUserStore } from "../stores/useUserStore";

const LoginPage = () => {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");

	const { login, loading } = useUserStore();

	const handleSubmit = (e) => {
		e.preventDefault();
		login(email, password);
	};

	return (
		<div className='flex flex-col justify-center py-16 sm:px-6 lg:px-8 bg-light-bg min-h-[calc(100vh-80px)]'>
			<motion.div
				className='sm:mx-auto sm:w-full sm:max-w-md'
				initial={{ opacity: 0, y: -20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.8 }}
			>
				<h2 className='mt-6 text-center text-[clamp(1.8rem,3vw,2.5rem)] font-extrabold text-dark-text'>Welcome Back</h2>
			</motion.div>

			<motion.div
				className='mt-8 sm:mx-auto sm:w-full sm:max-w-md'
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.8, delay: 0.2 }}
			>
				<div className='bg-white py-8 px-4 shadow-[0_10px_30px_rgba(0,0,0,0.05)] border border-border-color sm:rounded-[24px] sm:px-10 mx-4 sm:mx-0'>
					<form onSubmit={handleSubmit} className='space-y-6'>
						<div>
							<label htmlFor='email' className='block text-sm font-bold text-dark-text mb-2'>
								Email address
							</label>
							<div className='mt-1 relative rounded-md shadow-sm'>
								<div className='absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none'>
									<Mail className='h-5 w-5 text-gray-400' aria-hidden='true' />
								</div>
								<input
									id='email'
									type='email'
									required
									value={email}
									onChange={(e) => setEmail(e.target.value)}
									className='block w-full px-3 py-3 pl-10 bg-card-bg border-[1.5px] border-border-color 
									rounded-[12px] text-dark-text font-medium transition-colors
									 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-green/50 
									 focus:border-primary-green sm:text-sm'
									placeholder='you@example.com'
								/>
							</div>
						</div>

						<div>
							<label htmlFor='password' className='block text-sm font-bold text-dark-text mb-2'>
								Password
							</label>
							<div className='mt-1 relative rounded-md shadow-sm'>
								<div className='absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none'>
									<Lock className='h-5 w-5 text-gray-400' aria-hidden='true' />
								</div>
								<input
									id='password'
									type='password'
									required
									value={password}
									onChange={(e) => setPassword(e.target.value)}
									className='block w-full px-3 py-3 pl-10 bg-card-bg border-[1.5px] border-border-color 
									rounded-[12px] text-dark-text font-medium transition-colors placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-green/50 focus:border-primary-green sm:text-sm'
									placeholder='••••••••'
								/>
							</div>
						</div>

						<button
							type='submit'
							className='w-full flex justify-center py-3 px-4 border border-transparent 
							rounded-full shadow-sm text-sm font-bold text-black bg-primary-green
							 hover:-translate-y-[2px] hover:shadow-[0_10px_15px_-3px_rgba(118,224,55,0.3)] focus:outline-none focus:ring-2 focus:ring-offset-2
							  focus:ring-primary-green transition-all duration-250 ease-in-out disabled:opacity-50 mt-8'
							disabled={loading}
						>
							{loading ? (
								<>
									<Loader className='mr-2 h-5 w-5 animate-spin' aria-hidden='true' />
									Loading...
								</>
							) : (
								<>
									<LogIn className='mr-2 h-5 w-5' aria-hidden='true' />
									Login
								</>
							)}
						</button>
					</form>

					<p className='mt-8 text-center text-sm text-gray-text font-medium'>
						Not a member?{" "}
						<Link to='/signup' className='font-bold text-accent-orange hover:text-[#a64326] underline-offset-2 hover:underline transition-colors'>
							Sign up now <ArrowRight className='inline h-4 w-4 ml-1' />
						</Link>
					</p>
				</div>
			</motion.div>
		</div>
	);
};
export default LoginPage;
