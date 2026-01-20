import Image from "next/image";

export default function Home() {
  return (
    <main className="bg-black text-white min-h-screen">
      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-sm uppercase tracking-widest text-gray-400 mb-4">
            Premium Smartphone
          </p>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            iPhone 15 Pro
            <span className="block text-gray-400">Built with Titanium</span>
          </h1>
          <p className="mt-6 text-gray-300 max-w-md">
            Experience blazing-fast performance, stunning design, and a pro-level camera system.
          </p>

          <div className="mt-10 flex gap-4">
            <button className="bg-white text-black px-8 py-4 rounded-full font-semibold hover:bg-gray-200 transition">
              Buy Now
            </button>
            <button className="border border-gray-600 px-8 py-4 rounded-full hover:border-white transition">
              Learn More
            </button>
          </div>
        </div>

        <div className="flex justify-center">
          {/* <Image
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJO1e5UDkmXleIqL9kcTv8y_X-YCssYBugUQ&s"
            alt="iPhone"
            width={420}
            height={520}
            className="drop-shadow-2xl"
          /> */}
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJO1e5UDkmXleIqL9kcTv8y_X-YCssYBugUQ&s"
            alt="Item 1"
            className="w-100 h-150 object-cover rounded-lg mb-3"
          />
        </div>
      </section>

      {/* FEATURES */}
      <section className="bg-neutral-900 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-semibold text-center mb-14">
            Why iPhone
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-black rounded-2xl p-6">
              <h3 className="text-xl font-semibold mb-2">A17 Pro Chip</h3>
              <p className="text-gray-400">Desktop-class performance in your pocket.</p>
            </div>

            <div className="bg-black rounded-2xl p-6">
              <h3 className="text-xl font-semibold mb-2">48MP Camera</h3>
              <p className="text-gray-400">Capture stunning photos and cinematic videos.</p>
            </div>

            <div className="bg-black rounded-2xl p-6">
              <h3 className="text-xl font-semibold mb-2">All-Day Battery</h3>
              <p className="text-gray-400">Power that keeps up with your lifestyle.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-r from-gray-900 to-black text-center">
        <h2 className="text-4xl font-bold mb-6">Upgrade to iPhone Today</h2>
        <p className="text-gray-400 mb-8">Limited stock available. Order now.</p>
        <button className="bg-white text-black px-10 py-4 rounded-full font-semibold hover:bg-gray-200 transition">
          Order Now
        </button>
      </section>


    </main>
  );
}
