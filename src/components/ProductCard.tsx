import { Link } from 'react-router-dom';
import { Product } from '@/types';
import { ShoppingCart, Calendar } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="group bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <Link to={`/producto/${product.id}`}>
        <div className="relative overflow-hidden aspect-[3/4]">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
          {product.featured && (
            <div className="absolute top-2 right-2 bg-primary-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
              Destacado
            </div>
          )}
          {!product.inStock && (
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
              <span className="text-white text-lg font-semibold">
                Agotado
              </span>
            </div>
          )}
        </div>
      </Link>

      <div className="p-4">
        <Link to={`/producto/${product.id}`}>
          <h3 className="text-lg font-semibold text-gray-900 mb-2 hover:text-primary-600 transition-colors">
            {product.name}
          </h3>
        </Link>

        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
          {product.description}
        </p>

        <div className="flex items-center justify-between mb-3">
          <div>
            {product.rentalOption === 'ambos' || product.rentalOption === 'venta' ? (
              <div className="flex items-center space-x-2">
                <ShoppingCart className="w-4 h-4 text-gray-500" />
                <span className="text-lg font-bold text-gray-900">
                  {formatPrice(product.price)}
                </span>
              </div>
            ) : null}
            {product.rentalOption === 'ambos' && product.rentalPrice && (
              <div className="flex items-center space-x-2 mt-1">
                <Calendar className="w-4 h-4 text-gray-500" />
                <span className="text-sm text-gray-600">
                  {formatPrice(product.rentalPrice)}/día
                </span>
              </div>
            )}
            {product.rentalOption === 'alquiler' && product.rentalPrice && (
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4 text-gray-500" />
                <span className="text-lg font-bold text-gray-900">
                  {formatPrice(product.rentalPrice)}/día
                </span>
              </div>
            )}
          </div>
        </div>

        <Link
          to={`/producto/${product.id}`}
          className="block w-full bg-primary-600 text-white text-center py-2 rounded-lg hover:bg-primary-700 transition-colors"
        >
          Ver Detalles
        </Link>
      </div>
    </div>
  );
};
