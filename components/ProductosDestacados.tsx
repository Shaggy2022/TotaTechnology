import ProductCard from "./ProductCard";

type Producto = {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  imagen: string;
  video?: string | null;
};

interface Props {
  productos: Producto[];
}

export default function ProductosDestacados({
  productos,
}: Props) {
  return (
    <section className="bg-black py-16">
      <h2 className="text-4xl font-bold text-center text-blue-400 mb-10">
        📱 Productos Destacados
      </h2>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8 px-6">
        {productos.map((producto) => (
          <ProductCard
            key={producto.id}
            id={producto.id}
            nombre={producto.nombre}
            descripcion={producto.descripcion}
            precio={producto.precio}
            imagen={producto.imagen}
            video={producto.video}
          />
        ))}
      </div>
    </section>
  );
}