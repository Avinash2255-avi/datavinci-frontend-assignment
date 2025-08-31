import { useState } from "react";

const images = [
  "/images/img1.webp",
  "/images/img2.avif",
  "/images/img3.jpg",
  "/images/img4.jpg",
];

export default function ProductGallery() {
  const [selectedImage, setSelectedImage] = useState(images[0]);

  return (
    <div>
      
      <div className="border rounded-lg overflow-hidden mb-4">
        <img src={selectedImage} alt="Product" className="w-full" />
      </div>

      
      <div className="flex gap-3">
        {images.map((img, idx) => (
          <img
            key={idx}
            src={img}
            alt={`Thumbnail ${idx + 1}`}
            className={`w-20 h-20 border rounded-lg cursor-pointer object-cover ${
              selectedImage === img ? "border-blue-600" : "border-gray-300"
            }`}
            onClick={() => setSelectedImage(img)}
          />
        ))}
      </div>
    </div>
  );
}
