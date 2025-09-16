import {getProductById} from "@/lib/products";
import Image from "next/image";
import {notFound} from "next/navigation";
import {AddToCartForm} from "./AddToCartForm";
import BackButton from "@/app/products/[id]/BackButton";
import { Metadata } from "next";

export async function generateMetadata(
    { params }: { params: Promise<{ id: string }> }
): Promise<Metadata> {
    const { id } = await params;
    const product = await getProductById(id);

    if (!product) {
        return {
            title: "Товар не найден",
        };
    }

    return {
        title: product.name,
        description: product.description,
    };
}

export default async function ProductDetailPage({params}: { params: Promise<{ id: string }> }) {
    const {id} = await params;
    const product = await getProductById(id);

    if (!product) {
        notFound();
    }

    return (
        <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
                <Image
                    src={product.image}
                    alt={product.name}
                    width={500}
                    height={500}
                    className="rounded-lg"
                />
                <div>
                    <h1 className="text-3xl font-bold">{product.name}</h1>
                    <p className="text-xl text-blue-600 font-bold mt-2">
                        {product.price} ₽
                    </p>
                    <p className="mt-4 text-gray-700">{product.description}</p>
                    <AddToCartForm product={product}/>
                    <BackButton/> {}
                </div>
            </div>
        </div>
    );
}