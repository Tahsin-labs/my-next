export default function Footer() {
  return (
      <main className="bg-black text-white ">
            {/* FOOTER */}
      <footer className="bg-black border-t border-gray-800 mt-24">
        <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-4 gap-10 text-sm">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-semibold mb-3">iPhone Store</h3>
            <p className="text-gray-400">
              Premium iPhones with trusted quality and fast delivery.
            </p>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-semibold mb-3">Products</h4>
            <ul className="space-y-2 text-gray-400">
              <li>iPhone 15 Pro</li>
              <li>iPhone 15</li>
              <li>iPhone 14</li>
              <li>Accessories</li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold mb-3">Support</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Contact Us</li>
              <li>Warranty</li>
              <li>Shipping Info</li>
              <li>FAQs</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-3">Contact</h4>
            <ul className="space-y-2 text-gray-400">
              <li>📞 +880 163490469</li>
              <li>📧 support@iphonestore.com</li>
              <li>📍 Bangladesh</li>
            </ul>
          </div>
        </div>
      </footer>
    </main>
  );
}



