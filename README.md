# Elegance Events - Tienda Virtual de Ropa de Eventos

Tienda virtual moderna para venta y alquiler de ropa de eventos (bodas, galas, graduaciones, etc.)

## Características

- 🛍️ **Venta y Alquiler**: Opciones flexibles para comprar o alquilar prendas
- 👗 **Catálogo Completo**: Vestidos, trajes, accesorios para todo tipo de eventos
- 🛒 **Carrito de Compras**: Sistema de carrito integrado con persistencia en localStorage
- 💳 **Pasarela de Pago**: Múltiples métodos de pago (Tarjeta, PSE, Efectivo)
- 🔒 **Checkout Seguro**: Formulario completo con validación
- 📱 **Diseño Responsivo**: Funciona perfectamente en móviles, tablets y desktop
- 🎨 **UI Moderna**: Interfaz elegante con TailwindCSS

## Tecnologías

- React 18 + TypeScript
- Vite
- React Router
- TailwindCSS
- Lucide React (iconos)
- Context API (gestión de estado)

## Instalación

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Compilar para producción
npm run build
```

## Estructura del Proyecto

```
src/
├── components/     # Componentes reutilizables
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── ProductCard.tsx
│   └── PaymentIcons.tsx
├── pages/         # Páginas de la aplicación
│   ├── Home.tsx
│   ├── Catalog.tsx
│   ├── ProductDetail.tsx
│   ├── Cart.tsx
│   └── Checkout.tsx
├── context/       # Context API para estado global
│   └── CartContext.tsx
├── types/         # Tipos de TypeScript
│   └── index.ts
├── data/          # Datos de ejemplo
│   └── products.ts
└── utils/         # Utilidades
    └── cn.ts
```

## Uso

1. **Navegar por el catálogo**: Explora productos por categoría o busca específicamente
2. **Seleccionar producto**: Elige talla, color y si deseas comprar o alquilar
3. **Añadir al carrito**: Gestiona cantidades y revisa tu selección
4. **Proceder al checkout**: Completa tus datos y selecciona método de pago
5. **Finalizar compra**: Confirma tu pedido

## Métodos de Pago

### 💳 Tarjeta de Crédito/Débito
- Visa
- Mastercard
- American Express

### 🏦 PSE (Pagos Seguros en Línea)
- Bancolombia
- Davivienda
- BBVA
- Banco de Bogotá
- Y más bancos colombianos

### 💵 Efectivo
- Pago contraentrega
- Puntos de entrega disponibles

## Características de Seguridad

- ✅ Validación de formularios
- ✅ Encriptación SSL (simulada)
- ✅ Confirmación de pedido
- ✅ Persistencia de carrito

## Desarrollo

El proyecto utiliza:
- **Vite** para desarrollo rápido y HMR
- **TypeScript** para type safety
- **TailwindCSS** para estilos
- **React Router** para navegación
- **Context API** para estado global

## Licencia

MIT
