const BASE_URL = 'https://api.escuelajs.co/api/v1';

//Lista de imagenes personalizadas
const IMAGENES_PERSONALIZADAS = {
  3: "https://static.nb.com.ar/i/nb_GABINETE-GAMER-AUREOX-VANTH-ARX-205G_ver_bfac7c08047f11c586e03fbe6d04ab28.png", // Gabinete
  4: "https://spacegamer.com.ar/img/Public/1058-producto-1-2094.jpg", // Ram
  5: "https://storage-asset.msi.com/global/picture/product/product_1689728820bee4166c12b53c656c39ab1b81888843.webp", // RTX 4060 
  6:  "https://lssi.com.ar/assets/fotos/i7gen12_.jpg", // Procesador
};

// Funcion auxiliar que intercepta el producto y cambia la imagen si el ID está en el diccionario
const verificarEInyectarImagen = (producto) => {
  if (IMAGENES_PERSONALIZADAS[producto.id]) {
    return {
      ...producto,
      // Reemplazamos el array de imágenes original por uno con tu URL personalizada
      images: [IMAGENES_PERSONALIZADAS[producto.id]] 
    };
  }
  return producto;
};

export const apiService = {
  // Obtener todos los productos
  getProducts: async (categoryId = '') => {
    let url = `${BASE_URL}/products`;
    if (categoryId) {
      url += `?categoryId=${categoryId}`;
    }
    const response = await fetch(url);
    if (!response.ok) throw new Error('Error al obtener los productos');
    const data = await response.json();
    
    // Pasamos cada producto por el filtro de imágenes personalizadas
    return data.map(verificarEInyectarImagen);
  },

  // Obtener un producto por ID (Detalle)
  getProductById: async (id) => {
    const response = await fetch(`${BASE_URL}/products/${id}`);
    if (!response.ok) throw new Error('Producto no encontrado');
    const data = await response.json();
    
    // También lo filtramos acá para que mantenga la coherencia en la página de detalle
    return verificarEInyectarImagen(data);
  },

  // Obtener categorías
  getCategories: async () => {
    const response = await fetch(`${BASE_URL}/categories`);
    if (!response.ok) throw new Error('Error al obtener las categorías');
    const categories = await response.json();
    return categories.slice(0, 5); 
  }
};