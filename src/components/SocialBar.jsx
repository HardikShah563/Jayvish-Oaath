import React from 'react'

function SocialBar() {
    return (
        <div className="flex justify-center space-x-12 py-8">
            {['INSTAGRAM', 'TELEGRAM', 'FACEBOOK', 'TWITTER'].map((item) => (
                <span key={item} className="font-bold tracking-widest cursor-pointer hover:underline">
                    {item}
                </span>
            ))}
        </div>
    );
}

export default SocialBar