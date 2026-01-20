import Link from "next/link";
import React from "react";

export default function ItemCardGrid() {
    return (
        <div className="p-4 md:p-6 bg-gray-100 min-h-screen">
            <h1 className="text-2xl md:text-3xl font-bold mb-6 text-center text-gray-800">
                Item Grid
            </h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                {/* Item 1 */}
                <div className="rounded-xl shadow-md bg-white p-4 flex flex-col items-center transition-transform hover:scale-105">
                    <img
                        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJO1e5UDkmXleIqL9kcTv8y_X-YCssYBugUQ&s"
                        alt="Item 1"
                        className="w-full h-80 object-cover rounded-lg mb-3"
                    />
                    <h3 className="font-semibold text-lg text-gray-800">14 pro</h3>
                    <p className="text-gray-600 mb-3">$10</p>
                    <Link href="/items/details1">
                        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors w-full">
                            Details
                        </button>
                    </Link>
                </div>

                {/* Item 2 */}
                <div className="rounded-xl shadow-md bg-white p-4 flex flex-col items-center transition-transform hover:scale-105">
                    <img
                        src="https://lignearabais.ca/wp-content/uploads/2024/10/ip-15-pro-max-noir-1-scaled.jpg"
                        alt="Item 2"
                        className="w-full h-80 object-cover rounded-lg mb-3"
                    />
                    <h3 className="font-semibold text-lg text-gray-800">15 pro max</h3>
                    <p className="text-gray-600 mb-3">$20</p>
                    <Link href="/items/details2">
                        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors w-full">
                            Details
                        </button>
                    </Link>
                </div>

                {/* Item 3 */}
                <div className="rounded-xl shadow-md bg-white p-4 flex flex-col items-center transition-transform hover:scale-105">
                    <img
                        src="https://images.augustman.com/wp-content/uploads/sites/2/2023/09/25235700/Apple-iPhone-15-Pro-lineup-natural-titanium-back_instagram-773x1024.jpg"
                        alt="Item 3"
                        className="w-full h-80 object-cover rounded-lg mb-3"
                    />
                    <h3 className="font-semibold text-lg text-gray-800">16 pro</h3>
                    <p className="text-gray-600 mb-3">$30</p>
                    <Link href="/items/details3">
                        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors w-full">
                            Details
                        </button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
