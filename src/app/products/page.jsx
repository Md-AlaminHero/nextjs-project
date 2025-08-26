import Link from "next/link";

export default function ProductsPage() {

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


    return (
        <>
            <h2 className="text-center font-bold text-2xl py-10">All Products</h2>
            <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                {products.map(product => (
                    <div key={product.id} className="border rounded-xl p-4 shadow">
                        <img src={product.image} alt={product.name} className="w-full h-48 object-cover rounded-md" />
                        <h2 className="text-lg font-semibold mt-2">{product.name}</h2>
                        <p className="text-gray-600 text-sm">{product.description}</p>
                        <p className="text-blue-600 font-bold mt-2">${product.price}</p>
                        <Link href={`/products/${product.id}`}>
                            <button className="mt-3 bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 cursor-pointer">
                                Details
                            </button>
                        </Link>
                    </div>
                ))}
            </div>
        </>
    );
}
