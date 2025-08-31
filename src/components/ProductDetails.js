export default function ProductDetails() {
  return (
    <div>
      
      <h2 className="text-3xl font-bold mb-2">Manuka Honey</h2>
      <p className="text-gray-600 mb-4">UMF 24+ · MGO 1122+</p>

      
      <p className="mb-6">
        The Optimiser: For those times when only the best will do. 
        This premium honey is produced using science, care, and craft.
      </p>

      
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-2">Payment Options</h3>
        <div className="flex flex-wrap gap-3">
          <button className="border border-gray-400 px-4 py-2 rounded-lg hover:border-blue-600">
            One-time <br /> <span className="font-bold">$49.99</span>
          </button>
          <button className="border border-gray-400 px-4 py-2 rounded-lg hover:border-blue-600">
            Subscribe & Save <br /> <span className="font-bold">$44.99</span>
          </button>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-2">Size</h3>
        <div className="flex gap-3">
          <button className="border px-4 py-2 rounded">125g</button>
          <button className="border px-4 py-2 rounded">250g</button>
          <button className="border px-4 py-2 rounded">500g</button>
        </div>
      </div>

     
      <div className="flex items-center gap-4 mb-6">
        <input
          type="number"
          defaultValue={1}
          min={1}
          className="w-16 border px-2 py-1 rounded"
        />
        <button className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800">
          Add to Cart
        </button>
      </div>

      
      <div className="border-t pt-6 mt-6">
        <h3 className="text-lg font-semibold mb-4">Beauty Bundle</h3>

        
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 border rounded bg-gray-100 flex items-center justify-center text-xs text-center">
            UMF 24+
          </div>
          <div className="w-16 h-16 border rounded bg-gray-100 flex items-center justify-center text-xs text-center">
            MGO 1122+
          </div>
          <div className="w-16 h-16 border rounded bg-gray-100 flex items-center justify-center text-xs text-center">
            Wooden Spoon
          </div>
        </div>

        
        <div className="flex items-center justify-between">
          <p className="text-gray-700">
            <span className="line-through mr-2">$59.00</span>
            <span className="font-bold text-green-600">$49.99 USD</span>
          </p>
          <button className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800">
            Add Bundle to Cart
          </button>
        </div>
      </div>

      
      <div className="border-t pt-6 mt-6 space-y-4">
        <p className="text-gray-700">
          🚚 <span className="font-semibold">Free delivery on orders over $50</span>
        </p>
        <p className="text-gray-600">
          📅 Estimated Delivery:{" "}
          <span className="font-semibold">3–5 business days</span>
        </p>
        <div className="flex items-center gap-4">
          <span className="text-gray-600">Pay with:</span>
          <img src="/images/Visa_Logo.png" alt="Visa" className="h-6" />
          <img src="/images/Mastercard-logo.svg" alt="MasterCard" className="h-6" />
          <img src="/images/PayPal.svg" alt="PayPal" className="h-6" />
        </div>
      </div>

      
      <div className="border-t pt-6 mt-6">
        <h3 className="text-lg font-semibold mb-4">UMF / MGO Scale</h3>
        <div className="w-full bg-gray-200 rounded-full h-4 relative">
          <div className="bg-green-500 h-4 rounded-full w-4/5"></div>
        </div>
        <div className="flex justify-between text-xs text-gray-600 mt-2">
          <span>UMF 5+</span>
          <span>UMF 10+</span>
          <span>UMF 15+</span>
          <span>UMF 20+</span>
          <span>UMF 24+</span>
        </div>
      </div>
    </div>
  );
}
