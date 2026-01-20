import React from 'react';

const Details1 = () => {
  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Product Image */}
        <div className="bg-white shadow rounded-xl p-4">
          <img
            src="https://images.pexels.com/photos/18525574/pexels-photo-18525574.jpeg?cs=srgb&dl=pexels-zana-latif-2772032-18525574.jpg&fm=jpg"
            alt="Product"
            className="w-full h-auto rounded-lg"
          />
        </div>

        {/* Product Info */}
        <div className="bg-white shadow rounded-xl p-6">
          <h1 className="text-3xl font-bold mb-2">14 pro</h1>
          <p className="text-gray-600 mb-4">Fresh & beautiful red roses</p>

          <p className="text-2xl font-semibold text-green-600 mb-4">$120</p>

          <p className="text-gray-700 mb-6">
            This rose bouquet is perfect for gifting on special occasions.
            Freshly picked flowers with long-lasting fragrance.
          </p>

          {/* Quantity */}
          <div className="flex items-center gap-4 mb-6">
            <label className="font-medium">Quantity:</label>
            <input
              type="number"
              defaultValue={1}
              min={1}
              className="w-20 border rounded-lg px-3 py-1"
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-4">
            <button className="px-6 py-3 rounded-xl bg-black text-white hover:bg-gray-800">
              Add to Cart
            </button>
            <button className="px-6 py-3 rounded-xl border border-black hover:bg-gray-100">
              Buy Now
            </button>
          </div>
        </div>
      </div>

      {/* Extra Details */}
      <div className="mt-10 bg-white shadow rounded-xl p-6">
        <h2 className="text-xl font-semibold mb-3">Product Details</h2>
        <ul className="list-disc list-inside text-gray-700 space-y-2">
          <li>Fresh flowers</li>
          <li>Handmade bouquet</li>
          <li>Same-day delivery available</li>
          <li>Perfect for birthdays & anniversaries</li>
        </ul>
      </div>
    </div>
  );
};

export default Details1;




