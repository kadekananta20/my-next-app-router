import { retrieveData, retrieveDataById } from "@/lib/firebase/service";
import { NextRequest, NextResponse } from "next/server";


const data = [
        {
            id: 1,
            title: "Jordan Trunner O/S 'Space Jam Planet'",
            price: 1939000,
            image: "https://static.nike.com/a/images/t_web_pdp_936_v2/f_auto,u_126ab356-44d8-4a06-89b4-fcdcc8df0245,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/84d9182f-e0fe-431e-ab0a-6763eb932060/JORDAN+TRUNNER+O%2FS.png",


        },
        {
            id: 2,
            title: "Kobe Air Force 1 Low",
            price: 1909000,
            image: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco,u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/ed00c2f4-3b37-44ff-9b17-2e5e7aa1a148/KOBE+AIR+FORCE+1+LOW.png",

        },
        {
        id: 3,
        title: "Nike Air Max Ecstasy Plus",
        price: 2669000,
        image: "https://static.nike.com/a/images/t_web_pdp_535_v2/f_auto,u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/f100bc59-279b-478b-b4d4-04814b447ec1/AIR+MAX+ECSTASY+PLUS+QS.png",
        },
        {
        id: 4,
        title: "Nike Air Max Ecstasy Plus",
        price: 2669000,
        image: "https://static.nike.com/a/images/t_web_pdp_535_v2/f_auto,u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/f100bc59-279b-478b-b4d4-04814b447ec1/AIR+MAX+ECSTASY+PLUS+QS.png",
        },
       
    ];
export async function GET(request: NextRequest) {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (id) {
        const detailProduct = await retrieveDataById("products", id);
        if(detailProduct) {
            return NextResponse.json({status: 200, message: "Success", data: detailProduct});
        }

        return NextResponse.json({status: 404, message: "Not Found", data: {}, });
    }
    const products = await retrieveData("products");
    return NextResponse.json({status: 200, message: "Success", data: products});
}