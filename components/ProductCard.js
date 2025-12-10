import React, { useContext, useEffect } from 'react'
import { useRouter } from 'next/router';
import { cartCompareContext, cartContext } from '@/pages/_app';
import { MdHighQuality } from "react-icons/md";
import { MdVerified } from "react-icons/md";
import Tooltip from '@mui/material/Tooltip';
import { Api } from '@/services/service';
import { useTranslation } from "react-i18next";
import constant from '@/services/constant';

function ProductCard({ item, i, url, section }) {
    const router = useRouter()
    const [cartData, setCartData] = useContext(cartContext);
    console.log(item)
    const [cartCompareData, setCartCompareData] = useContext(cartCompareContext);
    console.log(cartCompareData)

    const { t } = useTranslation();

    console.log(constant?.currency)

    useEffect(() => {
        console.log(cartData)
    }, [cartData])

    const sponsoredProduct = async () => {
        if (section) {
            charngeCPC()
        } else {
            router.push(url)
        }
    }

    const charngeCPC = () => {
        let data = {
            seller: item?.userid
        }
        console.log(data)
        Api("post", 'chargeCPC', data, router).then(
            (res) => {
                console.log("res================>", res);
                if (res.status) {
                    router.push(url)
                }
            },
            (err) => {
                console.log(err);
            }
        );
    }

    return (
        <div className="w-full bg-custom-lightGrayColors relative" >
            {/* {(item?.is_verified || item?.is_quality) && <div className='bg-white absolute right-0 top-0 p-1 flex gap-1 border-0 border-custom-red'>
                {item?.is_verified && <Tooltip title="Verified by Islababa.com" arrow>
                    <MdVerified className='text-3xl text-green-800' />
                </Tooltip>}
                {item?.is_quality && <Tooltip title="Best Quality" arrow>
                    <MdHighQuality className='text-3xl text-custom-red' />
                </Tooltip>}
            </div>} */}
            <div className='w-full h-72  bg-[#F4F4F4] overflow-hidden'>
                <img className="object-contain object-center" height={'100%'} width={'100%'} src={item?.varients[0]?.image[0]} onClick={() => { sponsoredProduct() }} />
            </div>
            <div className='md:p-5 p-3'>
                <div className='w-full grid grid-cols-6'>
                    <div className='col-span-4'>
                        <p className="text-base font-normal	text-custom-black">{item?.name}</p>
                    </div>
                    {(item?.is_verified || item?.is_quality) && <div className='col-span-2 justify-end -mr-3  right-0 top-0  flex gap-1 border-0 border-custom-red'>
                        {item?.is_verified && <MdVerified className='text-3xl text-green-800' />}
                        {item?.is_quality && <MdHighQuality className='text-3xl text-custom-red' />}
                    </div>}
                </div>
                <div className="pt-2 flex justify-between items-center">
                    <p className="text-lg font-semibold	text-custom-black">{constant?.currency}{item?.price} <br /> <del className="text-custom-lightGrayColor"> {constant?.currency}{item?.offer}</del></p>
                    <p className="text-base font-semibold text-custom-black cursor-pointer"
                        onClick={() => {
                            let d = cartData || []
                            console.log(d, cartData)
                            let c = d.find(f => f._id === item?._id)
                            if (!c) {
                                if (item?.varients[0]?.color) {
                                    item.selectedColor = item?.varients[0]
                                }
                                item.image = item?.varients[0]?.image[0]
                                item.total = item.price
                                item.qty = 1
                                console.log(item)
                                if (d.length === 0) {
                                    d = [item]
                                } else {
                                    d.push(item)
                                }
                                setCartData(d)
                                localStorage.setItem("addCartDetail", JSON.stringify(d));
                            } else {
                                setCartData(d)
                                localStorage.setItem("addCartDetail", JSON.stringify(d));
                            }
                            router.push('/cart')
                        }}>{t("+ Add to Cart")}</p>
                </div>
                <div className='pt-2 flex justify-start items-center'>
                    <input className='h-4 w-4' type='checkbox' checked={cartCompareData.map(d => d._id).includes(item._id)}
                        onClick={() => {
                            localStorage.setItem("CompareClose", "open")
                            let d = cartCompareData || []
                            console.log(d, cartCompareData)
                            let c = d.find(f => f._id === item?._id)
                            if (!c) {
                                item.total = item.price
                                item.qty = 1
                                console.log(item)
                                if (d.length === 0) {
                                    d = [item]
                                } else {
                                    d.push(item)
                                }
                                setCartCompareData([...d])
                                localStorage.setItem("addCartCompare", JSON.stringify(d));
                            } else {
                                let c = d.filter(f => f._id !== item?._id)
                                setCartCompareData([...c])
                                localStorage.setItem("addCartCompare", JSON.stringify(c));
                            }
                        }}
                    />
                    <p className="text-base font-semibold text-custom-black  ml-5">{t("Add to Compare")}</p>
                </div>
            </div>
        </div>
    )
}

export default ProductCard
