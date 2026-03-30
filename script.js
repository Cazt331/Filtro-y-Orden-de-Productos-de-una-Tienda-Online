const productos = [
  { nombre: "Camiseta", precio: 15, categoria: "Ropa" },
  { nombre: "Laptop", precio: 800, categoria: "Electrónica" },
  { nombre: "Libro", precio: 12, categoria: "Educación" },
  { nombre: "Zapatos", precio: 50, categoria: "Ropa" },
  { nombre: "Celular", precio: 600, categoria: "Electrónica" },
  { nombre: "Auriculares", precio: 45, categoria: "Electrónica" },
];

console.log("--- Inventario Original ---");
console.log(productos);

// 2. filter(): Obtener los productos que cuesten menos de $100
const productosEconomicos = productos.filter(
  (producto) => producto.precio < 100,
);

console.log("\n--- 1. filter(): Productos menores a $100 ---");
console.log(productosEconomicos);

// 3. sort(): Ordenar los productos filtrados alfabéticamente por su nombre
const productosOrdenados = [...productosEconomicos].sort((a, b) => {
  return a.nombre.localeCompare(b.nombre);
});

console.log(
  "\n--- 2. sort(): Productos económicos ordenados alfabéticamente ---",
);
console.log(productosOrdenados);

// 4. map(): Generar un nuevo arreglo que contenga solo los nombres de los productos ordenados
const nombresDeProductos = productosOrdenados.map(
  (producto) => producto.nombre,
);

console.log("\n--- 3. map(): Lista de nombres (resultado final) ---");
console.log(nombresDeProductos);

const valorTotalInventario = productos.reduce((acumulador, producto) => {
  return acumulador + producto.precio;
}, 0);

console.log("\n--- 4. reduce() (Opcional): Valor total del inventario ---");
console.log(
  `El costo total de todos los productos es: $${valorTotalInventario}`,
);

// some(): Verificar si existe al menos un producto de la categoría "Educación"
const vendeEducacion = productos.some(
  (producto) => producto.categoria === "Educación",
);

console.log(
  "\n--- 5. some() (Opcional): ¿Vendemos artículos de Educación? ---",
);
console.log(
  vendeEducacion
    ? "Sí, tenemos artículos de educación."
    : "No, no hay artículos de educación.",
);
