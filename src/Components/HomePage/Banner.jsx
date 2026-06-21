import BannerImg from '../../assets/hero.png'

const Banner = () => {
    return (
        <div className='min-h-[80vh] text-center space-y-5'>
            <h2 className='font-bold text-6xl mt-8'>We Build <br />
                <span className='text-purple-500'>Productive</span> Apps</h2>
                <p className='text-gray-500 mt-4'>At HERO.IO , we craft innovative apps designed to make everyday life simpler, smarter, and more <br /> exciting.Our goal is to turn your ideas into digital experiences that truly make an impact.</p>
                <div className='fles justify-center gap-2 mt-6'>
                    <button className='btn'>play store</button>
                    <button className='btn'>App store</button>
                </div>
                <img className='ml-72 mt-8' src={BannerImg} alt="" />
        </div>
    );
};

export default Banner;