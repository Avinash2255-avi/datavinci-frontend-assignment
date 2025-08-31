import Navbar from "./components/Navbar";
import ProductGallery from "./components/ProductGallery";
import ProductDetails from "./components/ProductDetails";
import Footer from "./components/Footer";
import CheckboxTree from "./components/CheckboxTree"; 

function App() {
  return (
    <div>
      
      <div className="border-b pb-8 mb-8">
        <h1 className="text-3xl font-bold text-center my-6">Task 1: Responsive Product Page</h1>
        <Navbar />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 md:p-12">
          <ProductGallery />
          <ProductDetails />
        </div>
        <Footer />
      </div>

      
      <div className="p-6">
        <h1 className="text-3xl font-bold text-center my-6">Task 2: Nested Checkbox</h1>
        <CheckboxTree />
      </div>
    </div>
  );
}

export default App;
