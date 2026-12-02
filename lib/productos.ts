import { prisma } from "@/lib/prisma";

export async function obtenerProductos() {
  return prisma.producto.findMany();
}