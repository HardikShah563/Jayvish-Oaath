import React from 'react'

function TabFilter() {
    const tabs = ['Men', 'Caps & Bags', 'Outwears', 'Shoes', 'Popular'];
    const [activeTab, setActiveTab] = React.useState('Men');

    return (
        <>
            <h1
                className="text-[56px] md:text-[96px] lg:text-[100px] font-black tracking-[.07em] text-black leading-none select-none uppercase"
             
            >OUR COLLECTION</h1> <br />
            <p className='w-2xl text-gray-500 text-xl mx-auto'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Eaque modi, ad excepturi soluta commodi voluptatibus animi quas consectetur natus vel esse iure laborum corrupti libero beatae fugiat nam </p>
            <div className="flex justify-center space-x-4 my-10">
                {tabs.map(tab => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-8 py-3 ml-0 mr-1  rounded-full font-bold text-sm tracking-widest border-2 border-gray-300 ${activeTab === tab ? 'tab-active' : 'bg-white text-black'
                            }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>
        </>
    );
}

export default TabFilter