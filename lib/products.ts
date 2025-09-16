export type Product = {
    id: string;
    name: string;
    price: number;
    description: string;
    image: string;
};

// Моковые данные
const PRODUCTS: Product[] = [
    {
        id: "1",
        name: "Беспроводные наушники",
        price: 2999,
        description: "Высокое качество звука, до 20 часов работы.",
        image: "/images/image.jpg",
    },
    {
        id: "2",
        name: "Механическая клавиатура",
        price: 4599,
        description: "RGB подсветка, переключатели Cherry MX.",
        image: "/images/image.jpg",
    },
    {
        id: "3",
        name: "Игровая мышь",
        price: 1999,
        description: "6 кнопок, DPI до 16000.",
        image: "/images/image.jpg",
    },
    {
        id: "4",
        name: "Ноутбук Dell XPS",
        price: 89999,
        description: "Intel i7, 16GB RAM, SSD 512GB.",
        image: "/images/image.jpg",
    },
    {
        id: "5",
        name: "Смартфон Samsung Galaxy",
        price: 45999,
        description: "AMOLED экран, 128GB памяти.",
        image: "/images/image.jpg",
    },
    {
        id: "6",
        name: "Планшет Apple iPad",
        price: 39999,
        description: "Retina дисплей, поддержка Apple Pencil.",
        image: "/images/image.jpg",
    },
    {
        id: "7",
        name: "Умные часы",
        price: 12999,
        description: "Пульсометр, GPS, водонепроницаемость.",
        image: "/images/image.jpg",
    },
    {
        id: "8",
        name: "Power Bank 20000mAh",
        price: 2499,
        description: "Быстрая зарядка, 2 USB порта.",
        image: "/images/image.jpg",
    },
    {
        id: "9",
        name: "Веб-камера Full HD",
        price: 3499,
        description: "1080p, автофокус, микрофон.",
        image: "/images/image.jpg",
    },
    {
        id: "10",
        name: "USB-хаб 7 в 1",
        price: 1799,
        description: "HDMI, USB-C, SD-слот, Ethernet.",
        image: "/images/image.jpg",
    },
    {
        id: "11",
        name: "Веб-камера Full HD",
        price: 3499,
        description: "1080p, автофокус, микрофон.",
        image: "/images/image.jpg",
    },
    {
        id: "12",
        name: "USB-хаб 7 в 1",
        price: 1799,
        description: "HDMI, USB-C, SD-слот, Ethernet.",
        image: "/images/image.jpg",
    },
];

export async function getProducts(): Promise<Product[]> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return PRODUCTS;
}

export async function getProductById(id: string): Promise<Product | undefined> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return PRODUCTS.find((p) => p.id === id);
}