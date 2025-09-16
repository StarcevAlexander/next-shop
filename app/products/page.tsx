import ProductCard from "@/components/ProductCard";
import { getProducts, Product } from "@/lib/products";

export const revalidate = 3600;

export default async function ProductsPage() {
    const products: Product[] = await getProducts();

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8">Все товары</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
}