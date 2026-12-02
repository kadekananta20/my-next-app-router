"use client";

// import { getData } from "@/services/products";
import Image from "next/image";
import Link from "next/link";
import useSWR from "swr";


type ProductPageProps = { params: { slug: string[] } };
const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function ProductPage(props: ProductPageProps) {
  const { params } = props;
  const {data, error, isLoading} = useSWR(`${process.env.NEXT_PUBLIC_API_URL}/api/product`, 
    fetcher,
  );
  // const products = await getData
  // (`${process.env.NEXT_PUBLIC_URL}/api/product`);

  const products = {
    data: data?.data,
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-5 px-4">
      {products.data?.length > 0 &&
        products.data?.map((product: any) => (
          <Link key={product.id} href={`/product/detail/${product.id}`}>
            <div className="w-11/12 max-w-sm bg-white p-6 border border-gray-200 rounded-lg shadow-md my-5">
              <Image
                className="rounded-lg mb-6 w-full h-52 object-contain"
                src={product.image}
                alt={product.title}
                width={500}
                height={500}
                loading="lazy"
              />
              <div>
                <h5 className="text-xl text-gray-900 font-semibold tracking-tight min-h-14">
                  {product.name}
                </h5>

                <div className="flex items-center justify-between gap-2 mt-6">
                  <span className="text-2xl font-extrabold text-gray-900">
                    ${product.price}
                  </span>

                  <button
                    type="button"
                    className="inline-flex items-center whitespace-nowrap text-white bg-blue-700 hover:bg-blue-800 border border-transparent focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-3 py-2 focus:outline-none"
                  >
                    <svg
                      className="w-4 h-4 me-1.5"
                      aria-hidden="true"
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M5 4h1.5L9 16m0 0h8m-8 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm8 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm-8.5-3h9.25L19 7H7.312"
                      />
                    </svg>
                    Add to cart
                  </button>
                </div>
              </div>
            </div>
          </Link>
        ))}

      {params.slug && (
        <>
          <p>Category : {params.slug[0]}</p>
          <p>Gender : {params.slug[1]}</p>
          <p>Id : {params.slug[2]}</p>
        </>
      )}
    </div>
  );
}
