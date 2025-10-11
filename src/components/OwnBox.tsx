
import React from 'react';
import { useCart } from './CartProvider';

interface OwnBoxItem {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
  rating: number;
  deliveryTime: string;
  bestseller: boolean;
}

const OwnBox: React.FC = () => {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent, item: OwnBoxItem) => {
    e.stopPropagation(); 
    addToCart(item, 1);
    
    const button = e.target as HTMLElement;
    const originalText = button.textContent;
    button.textContent = 'Added!';
    button.classList.add('bg-green-700', 'text-white');
    
    setTimeout(() => {
      button.textContent = originalText;
      button.classList.remove('bg-green-700', 'text-white');
    }, 1000);
  };


  const items: OwnBoxItem[] = [
    {
      id: 13,
      name: 'Choco lava cake',
      price: 50,
      image: '/images/lava_cake.jpeg',
      description: 'A decadent chocolate lava cake with a gooey center.',
      rating: 4.5,
      deliveryTime: '15-20 mins',
      bestseller: true,
    },
    {
      id: 14,
      name: 'Paperboat mango',
      price: 10,
      image: '🥭',
      description: 'Refreshing and sweet mango juice drink.',
      rating: 4.8,
      deliveryTime: '5-10 mins',
      bestseller: false,
    },
    {
      id: 15,
      name: 'Frooti',
      price: 10,
      image: '🥭',
      description: 'Classic mango drink.',
      rating: 4.2,
      deliveryTime: '5-10 mins',
      bestseller: false,
    },
    {
      id: 16,
      name: 'Bisleri Water Bottle',
      price: 10,
      image: '💧',
      description: 'Purified mineral water.',
      rating: 4.9,
      deliveryTime: '5-10 mins',
      bestseller: true,
    },
    {
      id: 17,
      name: 'Tropicana Mango 200ml',
      price: 20,
      image: '🥭',
      description: 'Rich and pulpy mango juice.',
      rating: 4.6,
      deliveryTime: '5-10 mins',
      bestseller: false,
    },
    {
      id: 18,
      name: 'Tropicana Mixed Fruit',
      price: 20,
      image: '🍓',
      description: 'A blend of delicious fruits.',
      rating: 4.5,
      deliveryTime: '5-10 mins',
      bestseller: false,
    },
    {
      id: 19,
      name: 'Dairy Milk',
      price: 20,
      image: '🍫',
      description: 'Classic milk chocolate bar.',
      rating: 4.7,
      deliveryTime: '5-10 mins',
      bestseller: true,
    },
    {
      id: 20,
      name: 'Chocolate Muffin',
      price: 45,
      image: '🧁',
      description: 'Soft and rich chocolate muffin.',
      rating: 4.4,
      deliveryTime: '15-20 mins',
      bestseller: false,
    },
    {
      id: 21,
      name: 'Chocolate Cake',
      price: 100,
      image: '🍰',
      description: 'A slice of decadent chocolate cake.',
      rating: 4.8,
      deliveryTime: '20-25 mins',
      bestseller: true,
    },
    {
      id: 22,
      name: 'Coke',
      price: 20,
      image: '🥤',
      description: 'Classic Coca-Cola.',
      rating: 4.6,
      deliveryTime: '5-10 mins',
      bestseller: false,
    },
    {
      id: 23,
      name: 'Vanilla Chocochip Muffin',
      price: 65,
      image: '🧁',
      description: 'Vanilla muffin with chocolate chips.',
      rating: 4.5,
      deliveryTime: '15-20 mins',
      bestseller: false,
    },
    {
      id: 24,
      name: 'Lays',
      price: 10,
      image: '🥔',
      description: 'Classic salted potato chips.',
      rating: 4.3,
      deliveryTime: '5-10 mins',
      bestseller: false,
    },
    {
        id: 25,
        name: 'Potato Chips',
        price: 12,
        image: '🥔',
        description: 'Classic salted potato chips.',
        rating: 4.3,
        deliveryTime: '5-10 mins',
        bestseller: false,
    },
    {
      id: 26,
      name: 'Veg Puff',
      price: 25,
      image: '🥐',
      description: 'Crispy puff pastry with a savory vegetable filling.',
      rating: 4.5,
      deliveryTime: '15-20 mins',
      bestseller: true,
    },
    {
      id: 27,
      name: 'Dry Jammun',
      price: 30,
      image: '🍩',
      description: 'Sweet and delicious dry jamuns.',
      rating: 4.6,
      deliveryTime: '10-15 mins',
      bestseller: false,
    },
    {
      id: 28,
      name: 'Popcorn',
      price: 35,
      image: '🍿',
      description: 'Classic salted popcorn.',
      rating: 4.2,
      deliveryTime: '10-15 mins',
      bestseller: false,
    },
    {
      id: 29,
      name: 'Walnut Brownie',
      price: 45,
      image: '🍫',
      description: 'Rich chocolate brownie with walnuts.',
      rating: 4.7,
      deliveryTime: '15-20 mins',
      bestseller: false,
    },
    {
      id: 30,
      name: 'Chocolate Mousse',
      price: 75,
      image: '🍮',
      description: 'Light and airy chocolate mousse.',
      rating: 4.8,
      deliveryTime: '15-20 mins',
      bestseller: false,
    },
    {
      id: 31,
      name: 'Homemade Chocolate',
      price: 35,
      image: '🍫',
      description: 'Artisanal homemade chocolate.',
      rating: 4.9,
      deliveryTime: '10-15 mins',
      bestseller: true,
    },
  ];

  return (
    <section id="own-box" className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Create Your Own Box
          </h2>
          <p className="mt-4 text-lg text-gray-500">
            Select your favorite items to create a custom box.
          </p>
        </div>
        <div className="flex overflow-x-auto space-x-8 pb-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="relative bg-white rounded-lg shadow-lg overflow-hidden transition-transform duration-300 hover:scale-105 flex-shrink-0 w-80"
            >
              {item.bestseller && (
                <div className="absolute top-2 left-2 bg-yellow-400 text-black text-xs font-bold px-3 py-1 rounded-full">
                  Bestseller
                </div>
              )}
              <div className="relative h-48 flex items-center justify-center bg-gradient-to-br from-green-200 to-yellow-200">
                {item.image.startsWith('/') ? (
                    <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                ) : (
                    <span className="text-5xl">{item.image}</span>
                )}
              </div>
              <div className="p-4">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-lg font-bold text-gray-800">{item.name}</h3>
                  <div className="flex items-center">
                    <span className="text-yellow-500 mr-1">★</span>
                    <span>{item.rating}</span>
                  </div>
                </div>
                <p className="text-gray-600 text-sm mb-2">{item.description}</p>
                <div className="flex items-center text-gray-500 text-sm mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 mr-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span>{item.deliveryTime}</span>
                </div>
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-xl font-bold text-gray-900">₹{item.price}</span>
                    <p className="text-xs text-gray-500">Inclusive of taxes</p>
                  </div>
                  <button
                    onClick={(e) => handleAddToCart(e, item)}
                    className="bg-yellow-400 text-black font-bold py-2 px-4 rounded-lg hover:bg-yellow-500 transition-colors duration-300"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OwnBox;
