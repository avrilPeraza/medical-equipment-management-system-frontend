import React from 'react';

interface QCarouselItemProps {
    title: string;
    description: string;
    imgSrc: string;
    imgAlt: string;
    reverse: boolean;
}

const ItemCarousel: React.FC<QCarouselItemProps> = ({ title, description, imgSrc, imgAlt, reverse = false }) => (
    <section
        className={`flex flex-col ${reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'}  justify-between m-0 w-auto h-[600px] p-4 pt-3 pb-6 text-white items-center py-16 lg:py-20 sm:px-4 md:px-8 xl:px-14 2xl:px-20 relative`} // Ajusta la altura
        style={{ backgroundImage: `url(${imgSrc})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
    >
        <div className=" absolute inset-0 bg-black opacity-50"></div>

        <div className="absolute bottom-20 left-20 mx-5 mb-5 lg:mx-0 text-left">
            <div className="space-y-4">
                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-2xl font-bold font-serif">{title}</h2>
                <p className="text-lg sm:text-xl md:text-2xl lg:text-1xl">{description}</p>
            </div>
        </div>
    </section>
);

export default ItemCarousel;
