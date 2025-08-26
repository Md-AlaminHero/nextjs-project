import React from 'react'


export default function ProductDetails({ params }) {

    const products = [
        {
            id: 1,
            name: "Wireless Headphones",
            description: "High-quality over-ear wireless headphones with noise cancellation and long battery life.",
            price: 120.99,
            image: "https://i.postimg.cc/cHh7f63G/airpods-5023660-1280.jpg",
        },
        {
            id: 2,
            name: "Smart Watch",
            description: "A sleek smartwatch with fitness tracking, heart rate monitoring, and notification alerts.",
            price: 89.50,
            image: "https://i.postimg.cc/SQG1Gx4s/smartwatch-8300238-1280.jpg",
        },
        {
            id: 3,
            name: "Gaming Laptop",
            description: "Powerful gaming laptop with RTX graphics, high-refresh display, and RGB keyboard.",
            price: 1450.00,
            image: "https://i.postimg.cc/Pqz1kN2v/apple-1282241-1280.jpg",
        },
        {
            id: 4,
            name: "Bluetooth Speaker",
            description: "Portable Bluetooth speaker with deep bass, waterproof design, and 12-hour playtime.",
            price: 45.75,
            image: "https://i.postimg.cc/Qx279czW/speaker-5800162-1280.jpg",
        },
        {
            id: 5,
            name: "4K Monitor",
            description: "Ultra HD 27-inch monitor with vibrant colors and low blue light mode for eye comfort.",
            price: 299.99,
            image: "https://i.postimg.cc/ZnyR4M4s/2150757349.jpg",
        },
        {
            id: 1,
            name: "iPhone 15 Pro Max",
            description: "Apple’s most advanced iPhone with A17 Pro chip, titanium body, and powerful camera system.",
            price: 1299.00,
            image: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/iphone-14-pro-finish-select-202209-6-1inch-deeppurple?wid=940&hei=1112&fmt=png-alpha&.v=1661027785901",
        },
        {
            id: 2,
            name: "iPhone 15",
            description: "Sleek and powerful with Dynamic Island, A16 Bionic chip, and an advanced dual-camera system.",
            price: 899.00,
            image: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/iphone-15-finish-select-202309-6-1inch-blue?wid=940&hei=1112&fmt=png-alpha&.v=1693346851438",
        },
        {
            id: 3,
            name: "iPhone 14 Pro",
            description: "Featuring ProMotion, Always-On display, and the A16 Bionic chip for top performance.",
            price: 1099.00,
            image: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/iphone-14-pro-finish-select-202209-6-1inch-deeppurple?wid=940&hei=1112&fmt=png-alpha&.v=1661027785901",
        },
        {
            id: 4,
            name: "iPhone SE (3rd Gen)",
            description: "Compact and affordable with A15 Bionic chip, Touch ID, and 5G connectivity.",
            price: 429.00,
            image: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/iphone-15-finish-select-202309-6-1inch-blue?wid=940&hei=1112&fmt=png-alpha&.v=1693346851438",
        },
    ];


    const productId = parseInt(params.id);
    const product = products.find((p) => p.id === productId);

    if (!product) {
        return (
            <div className="p-6 text-center">
                <h2 className="text-2xl font-bold text-red-500">Product not found</h2>
            </div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto p-6">
            <img
                src={product.image}
                alt={product.name}
                className="w-full h-96 object-contain rounded-lg shadow-md"
            />
            <h1 className="text-3xl font-bold mt-4">Product Name: {product.name}</h1>
            <p className="text-gray-600 mt-2">Description: {product.description}</p>
            <p className="text-2xl font-semibold text-blue-600 mt-4">
                Price: ${product.price}
            </p>
        </div>
    );
}

