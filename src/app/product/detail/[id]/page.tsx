
import { getData } from "@/services/products";

export default async function DetailProductPage(props: any) {
    const { params } = props;
    const { id } = await params;

    const product = await getData("http://localhost:3000/api/product/?id=" + id);

    return (
        <div className="container mx-auto my-10">
            <div className="w-1/2 mx-auto border border-gray-700">

                <img
                    src={product.data.image}
                    alt={product.data.title}
                    className="w-full h-[65vh] object-cover"
                />

                <div className="bg-white p-4 px-6">
                    <h3>{product.data.name}</h3>
                    <p>Price: ${product.data.price}</p>
                </div>

            </div>
        </div>
    );
}
