import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { products } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { ShoppingCart, Calendar, Check } from 'lucide-react';

export const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addItem } = useCart();
  
  const product = products.find((p) => p.id === id);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [isRental, setIsRental] = useState(false);
  const [rentalDays, setRentalDays] = useState(3);
  const [quantity, setQuantity] = useState(1);
  const [showSuccess, setShowSuccess] = useState(false);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p>Producto no encontrado</p>
      </div>
    );
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) {
      alert('Por favor selecciona talla y color');
      return;
    }

    addItem({
      product,
      quantity,
      size: selectedSize,
      color: selectedColor,
      isRental,
      rentalDays: isRental ? rentalDays : undefined,
    });

    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const totalPrice = isRental && product.rentalPrice
    ? product.rentalPrice * rentalDays * quantity
    : product.price * quantity;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Images */}
        <div>
          <img
            src={product.image}
            alt={product.name}
            className="w-full rounded-lg shadow-lg mb-4"
          />
          <div className="grid grid-cols-4 gap-2">
            {product.images.map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt={`${product.name} ${idx + 1}`}
                className="w-full h-20 object-cover rounded cursor-pointer hover:opacity-75"
              />
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div>
          <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
          <p className="text-gray-600 mb-6">{product.description}</p>

          {/* Rental/Purchase Toggle */}
          {product.rentalOption === 'ambos' && (
            <div className="mb-6">
              <div className="flex gap-4">
                <button
                  onClick={() => setIsRental(false)}
                  className={`flex-1 py-3 rounded-lg font-semibold transition-colors ${
                    !isRental
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-200 text-gray-700'
                  }`}
                >
                  <ShoppingCart className="w-5 h-5 inline mr-2" />
                  Comprar
                </button>
                <button
                  onClick={() => setIsRental(true)}
                  className={`flex-1 py-3 rounded-lg font-semibold transition-colors ${
                    isRental
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-200 text-gray-700'
                  }`}
                >
                  <Calendar className="w-5 h-5 inline mr-2" />
                  Alquilar
                </button>
              </div>
            </div>
          )}

          {/* Rental Days */}
          {isRental && product.rentalPrice && (
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">
                Días de alquiler
              </label>
              <input
                type="number"
                min="1"
                value={rentalDays}
                onChange={(e) => setRentalDays(parseInt(e.target.value) || 1)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>
          )}

          {/* Size Selection */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">Talla</label>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-4 py-2 rounded-lg border-2 transition-colors ${
                    selectedSize === size
                      ? 'border-primary-600 bg-primary-50 text-primary-600'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Color Selection */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">Color</label>
            <div className="flex flex-wrap gap-2">
              {product.colors.map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`px-4 py-2 rounded-lg border-2 transition-colors ${
                    selectedColor === color
                      ? 'border-primary-600 bg-primary-50 text-primary-600'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">Cantidad</label>
            <input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
              className="w-24 px-4 py-2 border border-gray-300 rounded-lg"
            />
          </div>

          {/* Price */}
          <div className="mb-6">
            <div className="text-3xl font-bold text-primary-600">
              {formatPrice(totalPrice)}
            </div>
            {isRental && product.rentalPrice && (
              <p className="text-sm text-gray-600">
                {formatPrice(product.rentalPrice)} por día × {rentalDays} días
              </p>
            )}
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className="w-full bg-primary-600 text-white py-4 rounded-lg font-semibold hover:bg-primary-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {product.inStock ? 'Agregar al Carrito' : 'Agotado'}
          </button>

          {/* Success Message */}
          {showSuccess && (
            <div className="mt-4 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded flex items-center">
              <Check className="w-5 h-5 mr-2" />
              Producto agregado al carrito
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
