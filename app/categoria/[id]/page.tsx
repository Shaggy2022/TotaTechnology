import { prisma } from "@/lib/prisma";
import ProductCard from "@/components/ProductCard";
import Link from "next/link";
import CartIcon from "@/components/CartIcon";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function CategoriaPage({
  params,
}: Props) {

  const { id } = await params;

  const categoriaId = Number(id);

  const categoria =
    await prisma.categoria.findUnique({
      where: {
        id: categoriaId,
      },
    });

  const productos =
    await prisma.producto.findMany({
      where: {
        categoriaId,
      },
    });

  return (
    <main className="bg-black min-h-screen text-white p-10">

      <div className="flex justify-between items-center mb-10">

        <Link
          href="/" className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700
          px-5 py-3 rounded-xl font-semibold shadow-lg transition-all duration-200
          hover:scale-105 active:scale-95"
        >
          🏠 Volver al Inicio
        </Link>

        <CartIcon />

      </div>

      <h1 className="text-5xl font-bold text-blue-400 mb-10">
        {categoria?.nombre}
      </h1>

      {productos.length === 0 ? (
        <div className="text-center text-gray-400">
          No hay productos registrados en esta categoría.
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {productos.map((producto) => (
            <ProductCard
              key={producto.id}
              id={producto.id}
              nombre={producto.nombre}
              descripcion={producto.descripcion}
              precio={producto.precio}
              imagen={producto.imagen}
            />
          ))}
        </div>
      )}

    </main>
  );
}