const LoadingSpinner = () => {
	return (
		<div className='flex items-center justify-center min-h-screen bg-light-bg'>
			<div className='relative'>
				<div className='w-20 h-20 border-green-100 border-4 rounded-full' />
				<div className='w-20 h-20 border-primary-green border-t-4 animate-spin rounded-full absolute left-0 top-0' />
				<div className='sr-only'>Loading</div>
			</div>
		</div>
	);
};

export default LoadingSpinner;
