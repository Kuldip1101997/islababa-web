import React, { useContext, useEffect, useState } from 'react'
import { IoIosStar } from "react-icons/io";
import { TbCar } from "react-icons/tb";
import { GrFormNext } from "react-icons/gr";
import { IoRemoveSharp } from "react-icons/io5";
import { IoAddSharp } from "react-icons/io5";
import { useRouter } from "next/router";
import { Api } from '@/services/service';
import { cartContext, userContext } from '../_app';
import ProductCard from '@/components/ProductCard';
import Box from '@mui/material/Box';
import Rating from '@mui/material/Rating';
import StarIcon from '@mui/icons-material/Star';
import { RxCrossCircled } from 'react-icons/rx'
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import moment from 'moment';
import { FaRegHeart } from "react-icons/fa";
import { FaHeart } from "react-icons/fa6";
import { FaCheck } from "react-icons/fa6";
import {
    Elements,
    useElements,
    useStripe,
    ElementProps,
    PaymentElement,
    Ele,
} from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import CheckoutForm from '@/components/Checkout/stripe';
const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_API_KEY);
import { useTranslation } from "react-i18next";
import constant from '@/services/constant';

function ProductDetail(props) {
    const router = useRouter();
    console.log(router)
    const [productsId, setProductsId] = useState({});
    const [cartData, setCartData] = useContext(cartContext);
    const [selectedImage, setSelectedImage] = useState('');
    const [selectedImageList, setSelectedImageList] = useState([]);
    const [productList, SetProductList] = useState([])
    const [showcart, setShowcart] = useState(false);
    const [shippingAddressData, setShippingAddressData] = useState({
        firstName: "",
        address: "",
        pinCode: "",
        phoneNumber: "",
        city: "",
        country: "",
    });
    const [user, setUser] = useContext(userContext);
    const [favourite, setFavourite] = useState(false);
    const [selectedColor, setSelectedColor] = useState('');
    const [reviews, setReviews] = useState('product');
    const [productReviews, setProductReviews] = useState([]);

    const [showPayment, setShowPayment] = useState(false);
    const [clientSecret, setClientSecret] = useState('');

    const { t } = useTranslation();
    const [vat, setVat] = useState(20);
    const [vatTotal, setVatTotal] = useState(0);



    useEffect(() => {
        if (router?.query?.id) {
            getProductById()
        }
    }, [router?.query?.id])

    useEffect(() => {
        if (user?.token) {
            // profile()
        }
    }, [user?.token]);

    // useEffect(() => {
    //     if (router.query.clientSecret) {
    //         setShowPayment(false)
    //         createProductRquest()
    //     }
    // }, [router]);

    const getProductById = async () => {
        let url = `getProductByslug/${router?.query?.id}`
        if (user?.token) {
            url = `getProductByslug/${router?.query?.id}?user=${user?._id}`
        }
        props.loader(true);
        Api("get", url, '', router).then(
            (res) => {
                props.loader(false);
                console.log("res================>", res);
                res.data.qty = 1;
                res.data.total = (res.data?.price * res.data.qty).toFixed(2)
                setProductsId(res.data);
                console.log(res?.data?.minQuantity)

                res.data?.varients[0].selected.forEach(ele => {
                    ele.request = 0
                })
                setSelectedColor(res.data?.varients[0])
                setSelectedImageList(res.data?.varients[0].image)
                setSelectedImage(res.data?.varients[0].image[0])
                getproductByCategory(res.data.category?.slug, res.data._id)
                setProductReviews(res.data?.reviews)
                setVatTotal((res.data.price / 100) * vat)
                if (router.query.clientSecret) {
                    setShowPayment(false)
                    createProductRquest()
                }
            },
            (err) => {
                props.loader(false);
                console.log(err);
                props.toaster({ type: "error", message: err?.message });
            }
        );
    };

    const getproductByCategory = async (category_id, product_id) => {
        props.loader(true);
        Api("get", `getProductBycategoryId?category=${category_id}&product_id=${product_id}`, "", router).then(
            (res) => {
                props.loader(false);
                console.log("res================>", res);
                const sameItem = res.data.filter(f => f._id !== router?.query?.id)
                SetProductList(sameItem)
            },
            (err) => {
                props.loader(false);
                console.log(err);
                props.toaster({ type: "error", message: err?.message });
            }
        );
    };

    const createProductRquest = () => {
        // e.preventDefault();
        // return
        // if (cartData?.length === 0) {
        //     props.toaster({ type: "warning", message: 'Your cart is empty' });
        //     return
        // }
        let d1 = localStorage.getItem("productDetalis");

        let address = localStorage.getItem("shippingAddressData");
        let d = JSON.parse(d1)
        let data = {
            product: d?._id,
            // image: element.selectedColor?.image,
            image: d?.selectedImage,
            color: d?.selectedColor?.color,
            total: d?.price * d?.qty,
            price: d?.price,
            qty: d?.qty,
            seller_id: d?.userid,
        }

        // cartData.forEach(element => {
        //     data.push({
        //         product: element?._id,
        //         image: element.selectedColor?.image,
        //         color: element.selectedColor?.color,
        //         total: element.total,
        //         price: element.price,
        //         qty: element.qty,
        //         seller_id: element.userid,
        //     })
        // });
        let newData = {
            productDetail: [data],
            total: d?.price * d?.qty,
            shiping_address: JSON.parse(address)
        }

        console.log(data)
        console.log(newData)
        props.loader(true);
        Api("post", 'createProductRquest', newData, router).then(
            (res) => {
                props.loader(false);
                console.log("res================>", res);
                if (res.status) {
                    // setCartData([]);
                    // setCartTotal(0);
                    // localStorage.removeItem("addCartDetail");
                    props.toaster({ type: "success", message: res.data?.message });
                    router.replace('/orders')
                }
                else {
                    props.toaster({ type: "error", message: res?.data?.message });
                }

            },
            (err) => {
                props.loader(false);
                console.log(err);
                props.toaster({ type: "error", message: err?.message });
            }
        );
    }

    const profile = () => {
        props.loader(true);
        Api("get", "getProfile", "", router).then(
            (res) => {
                console.log("res================>", res);
                props.loader(false);

                if (res?.status) {
                    setShippingAddressData(res.data?.shiping_address);
                } else {
                    console.log(res?.data?.message);
                    props.toaster({ type: "error", message: res?.data?.message });
                }
            },
            (err) => {
                props.loader(false);
                console.log(err);
                props.toaster({ type: "error", message: err?.data?.message });
                props.toaster({ type: "error", message: err?.message });
            }
        );
    };

    const addremovefavourite = () => {
        if (!user?.token) {
            props.toaster({ type: "success", message: 'Login required' });
            return
        }
        let data = {
            product: productsId?._id,
        }

        console.log(data)
        props.loader(true);
        Api("post", 'addremovefavourite ', data, router).then(
            (res) => {
                props.loader(false);
                console.log("res================>", res);
                if (res.status) {
                    props.toaster({ type: "success", message: res.data?.message });
                    getProductById()
                }
                else {
                    props.toaster({ type: "error", message: res?.data?.message });
                }

            },
            (err) => {
                props.loader(false);
                console.log(err);
                props.toaster({ type: "error", message: err?.message });
            }
        );
    }

    const appearance = {
        theme: "stripe",
        // theme: "default",
        // layout: "tabs",
        // paymentMethodOrder: ["apple_pay", "google_pay", "card"],
    };

    const options = {
        clientSecret,
        appearance,
    };

    const payment = (e) => {
        e.preventDefault();
        productsId.selectedColor = selectedColor;
        productsId.selectedImage = selectedImage;
        localStorage.setItem("shippingAddressData", JSON.stringify(shippingAddressData));
        localStorage.setItem("productDetalis", JSON.stringify(productsId));
        const cur = {
            "$": "USD",
            "£": "GBP",
            "€": "EUR"
        }

        const data = {
            price: productsId.price * productsId.qty.toFixed(2),
            currency: 'EUR'
        };
        console.log(data);
        props.loader(true);
        Api("post", `poststripe`, data, router).then(
            (res) => {
                props.loader(false);
                console.log("Payment called", res);
                setClientSecret(res.clientSecret);
                setShowcart(false)
                setShowPayment(true)
            },
            (err) => {
                console.log(err);
                props.loader(false);
                props.toaster({ type: "error", message: err?.message });
            }
        );
    };

    return (
        <div className="bg-white w-full">
            <section className="bg-white w-full  relative flex flex-col justify-center items-center">
                <div className="mx-auto w-full md:px-10 px-5 md:pt-10 pt-5 md:pb-10 pb-5">
                    <div className='grid md:grid-cols-3 grid-cols-1 w-full gap-5'>
                        <div className='w-full col-span-2'>
                            <p className='text-custom-newBlacks md:text-lg text-base font-semibold'>{productsId?.name}</p>
                            {productsId?.reviews?.length === 0 && <p className='text-custom-newBlackColor font-normal text-sm pt-5'>{t("No reviews yet")}</p>}
                            {productsId?.reviews?.length > 0 && <Box sx={{ width: 200, display: 'flex', alignItems: 'center' }}>
                                <Rating
                                    name="text-feedback"
                                    value={productsId?.rating}
                                    readOnly
                                    precision={0.5}
                                    emptyIcon={<StarIcon style={{ opacity: 0.55 }} fontSize="inherit" />}
                                />
                                <Box sx={{ ml: 2 }}>{productsId?.rating}</Box>
                            </Box>}
                            {/* <div className='bg-custom-newLightGrayColors w-full h-[40px] rounded mt-2 flex justify-start items-center px-2'>
                                <p className='text-custom-newBlacks md:text-sm text-xs font-normal'><span className='underline underline-offset-4'>Changsha Hongli Technology Co., Ltd.</span> . 1 yr .</p>
                                <img className='mx-2' src='/image-25.png' />
                                <p className='text-custom-newBlacks md:text-sm text-xs font-normal'>CN</p>
                            </div> */}
                            <div className='grid md:grid-cols-12 grid-cols-1 w-full gap-5 mt-5'>
                                <div className='w-full md:h-[500px] flex md:flex-col flex-row overflow-y-auto overflow-x-hidden'>
                                    {selectedImageList?.map((item, i) => (<div className='w-full'>
                                        <img className={`md:!w-[60px] w-[60px] md:h-[60px] h-[60px] object-contain md:mb-5 p-2 rounded-[10px] ${selectedImage === item ? 'border border-black' : ''}`} src={item}
                                            onClick={() => {
                                                setSelectedImage(item)
                                            }} />
                                    </div>))}
                                </div>
                                <div className='w-full col-span-11 bg-custom-newLightGrayColors rounded-[20px]'>
                                    <img className='w-full md:h-[500px] object-contain' src={selectedImage} />
                                </div>
                            </div>

                            {productList?.length > 0 &&
                                <div className='bg-white w-full md:mt-10 mt-5'>
                                    <p className='text-custom-newDarkBlack md:text-xl text-xl font-bold text-start md:pb-10 pb-5'>{t("Other recommendations for your business")}</p>
                                    <div className='grid md:grid-cols-3 grid-cols-1 w-full gap-5'>
                                        {productList.slice(0, 4).map((item, i) => (
                                            <div key={i} className='w-full'>
                                                <ProductCard item={item} i={i} url={`/product-detail/${item?.slug}`} />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            }


                            <div className='pt-5 border-b border-b-custom-newOffWhite pb-5'>
                                {/* border-t border-t-custom-newOffWhite */}
                                <p className='text-custom-newBlacks text-xl font-bold'>{t("Key attributes")}</p>

                                <div className='pt-5'>
                                    {/* <p className='text-custom-newBlackColor text-sm	font-semibold '>Industry-specific attributes</p> */}
                                    {productsId?.attributes?.map((item, i) => (<div key={i} className='w-full border border-custom-newOffWhite  grid md:grid-cols-2 grid-cols-1'>
                                        <div className='bg-custom-offWhiteColor flex justify-start items-center md:px-5 px-3 border-r border-r-custom-newOffWhite'>
                                            <p className='text-custom-newBlacks font-normal md:text-base text-xs'>{item?.name}</p>
                                        </div>
                                        <div className='bg-white flex justify-start items-center md:px-5 px-3 py-1'>
                                            <p className='text-custom-newBlacks font-medium md:text-base text-xs'>{item?.value}</p>
                                        </div>
                                    </div>))}
                                </div>

                                {/* <div className='pt-5'>
                                    <p className='text-custom-newBlackColor text-sm	font-semibold'>Other attributes</p>
                                    <div className='w-full h-[47px] border border-custom-newOffWhite mt-5 grid md:grid-cols-2 grid-cols-1'>
                                        <div className='bg-custom-offWhiteColor flex justify-start items-center md:px-5 px-3 border-r border-r-custom-newOffWhite'>
                                            <p className='text-custom-newBlacks font-normal md:text-base text-xs'>Place of Origin</p>
                                        </div>
                                        <div className='bg-white flex justify-start items-center md:px-5 px-3'>
                                            <p className='text-custom-newBlacks font-medium md:text-base text-xs'>China</p>
                                        </div>
                                    </div>

                                    <div className='w-full h-[47px] border border-custom-newOffWhite grid md:grid-cols-2 grid-cols-1'>
                                        <div className='bg-custom-offWhiteColor flex justify-start items-center md:px-5 px-3 border-r border-r-custom-newOffWhite'>
                                            <p className='text-custom-newBlacks font-normal md:text-base text-xs'>Products Status</p>
                                        </div>
                                        <div className='bg-white flex justify-start items-center md:px-5 px-3'>
                                            <p className='text-custom-newBlacks font-medium md:text-base text-xs'>Stock</p>
                                        </div>
                                    </div>

                                    <div className='w-full h-[47px] border border-custom-newOffWhite grid md:grid-cols-2 grid-cols-1'>
                                        <div className='bg-custom-offWhiteColor flex justify-start items-center md:px-5 px-3 border-r border-r-custom-newOffWhite'>
                                            <p className='text-custom-newBlacks font-normal md:text-base text-xs'>Type</p>
                                        </div>
                                        <div className='bg-white flex justify-start items-center md:px-5 px-3'>
                                            <p className='text-custom-newBlacks font-medium md:text-base text-xs'>Graphics & Multimedia</p>
                                        </div>
                                    </div>

                                    <div className='w-full h-[47px] border border-custom-newOffWhite grid md:grid-cols-2 grid-cols-1'>
                                        <div className='bg-custom-offWhiteColor flex justify-start items-center md:px-5 px-3 border-r border-r-custom-newOffWhite'>
                                            <p className='text-custom-newBlacks font-normal md:text-base text-xs'>Brand Name</p>
                                        </div>
                                        <div className='bg-white flex justify-start items-center md:px-5 px-3'>
                                            <p className='text-custom-newBlacks font-medium md:text-base text-xs'>Hongli</p>
                                        </div>
                                    </div>

                                </div>

                                <div className='pt-5'>
                                    <p className='text-custom-newBlackColor text-sm	font-semibold'>Packaging and delivery</p>

                                    <div className='w-full h-[47px] border border-custom-newOffWhite mt-5 grid md:grid-cols-2 grid-cols-1'>
                                        <div className='bg-custom-offWhiteColor flex justify-start items-center md:px-5 px-3 border-r border-r-custom-newOffWhite'>
                                            <p className='text-custom-newBlacks font-normal md:text-base text-xs'>Selling Units:</p>
                                        </div>
                                        <div className='bg-white flex justify-start items-center md:px-5 px-3'>
                                            <p className='text-custom-newBlacks font-medium md:text-base text-xs'>Single item</p>
                                        </div>
                                    </div>

                                    <div className='w-full h-[47px] border border-custom-newOffWhite grid md:grid-cols-2 grid-cols-1'>
                                        <div className='bg-custom-offWhiteColor flex justify-start items-center md:px-5 px-3 border-r border-r-custom-newOffWhite'>
                                            <p className='text-custom-newBlacks font-normal md:text-base text-xs'>Single package size:</p>
                                        </div>
                                        <div className='bg-white flex justify-start items-center md:px-5 px-3'>
                                            <p className='text-custom-newBlacks font-medium md:text-base text-xs'>1X1X1 cm</p>
                                        </div>
                                    </div>

                                    <div className='w-full h-[47px] border border-custom-newOffWhite grid md:grid-cols-2 grid-cols-1'>
                                        <div className='bg-custom-offWhiteColor flex justify-start items-center md:px-5 px-3 border-r border-r-custom-newOffWhite'>
                                            <p className='text-custom-newBlacks font-normal md:text-base text-xs'>Single gross weight:</p>
                                        </div>
                                        <div className='bg-white flex justify-start items-center md:px-5 px-3'>
                                            <p className='text-custom-newBlacks font-medium md:text-base text-xs'>1.000 kg</p>
                                        </div>
                                    </div>

                                </div> */}

                            </div>

                            <div className='pt-5'>
                                <p className='text-custom-newBlacks text-xl	font-bold'>{t("Ratings & Reviews")}</p>

                                <div className='w-full'>
                                    <div className='flex justify-start items-center gap-5 py-5'>
                                        <p className={`text-custom-newBlacks font-normal text-base cursor-pointer ${reviews === 'product' ? 'underline underline-offset-8' : ''}`} onClick={() => { setReviews('product'); setProductReviews(productsId?.reviews) }}>{t("Product reviews")}</p>
                                        <p className={`text-custom-newBlacks font-normal text-base cursor-pointer ${reviews === 'product' ? '' : 'underline underline-offset-8'}`} onClick={() => { setReviews('seller'); setProductReviews(productsId?.sellerreviews) }}>{t("Seller reviews")}</p>
                                    </div>
                                    <p className='text-custom-blackColor font-bold	md:text-2xl text-base'>{reviews === 'product' ? productsId?.rating : productsId?.seller}  <sapn className='text-custom-blackColor font-normal md:text-base  text-xs'>{t("/5 Very satisfied")}</sapn></p>

                                    {/* <div className='w-[50%]'>
                                    <div className='flex justify-between items-center pt-5'>
                                        <p className='text-custom-newBlacks font-normal text-base'>Supplier service</p>
                                        <div className='flex justify-start items-center'>
                                            <img src='/image-22.png' />
                                            <p className='text-custom-newBlacks font-normal text-base ml-5'>4.9</p>
                                        </div>
                                    </div>

                                    <div className='flex justify-between items-center pt-2'>
                                        <p className='text-custom-newBlacks font-normal text-base'>On-time shipment</p>
                                        <div className='flex justify-start items-center'>
                                            <img src='/image-22.png' />
                                            <p className='text-custom-newBlacks font-normal text-base ml-5'>4.9</p>
                                        </div>
                                    </div>

                                    <div className='flex justify-between items-center pt-2'>
                                        <p className='text-custom-newBlacks font-normal text-base'>Product quality</p>
                                        <div className='flex justify-start items-center'>
                                            <img src='/image-22.png' />
                                            <p className='text-custom-newBlacks font-normal text-base ml-5'>4.9</p>
                                        </div>
                                    </div>
                                </div> */}

                                    {productReviews?.map((item, i) => (
                                        <div key={i} className='w-full'>
                                            <div className='pt-5 flex justify-start items-center'>
                                                <div className='w-[40px] h-[40px] bg-custom-newBlue rounded-full flex justify-center items-center'>
                                                    <p className='text-white text-xl font-bold'>{item?.posted_by?.username?.charAt(0).toUpperCase()}</p>
                                                </div>
                                                <div className='ml-5'>
                                                    <div className='flex'>
                                                        <p className='text-custom-newBlacks font-normal text-xs'>{item?.posted_by?.username}</p>
                                                        {/* <img className='h-[15px] w-[22px] ml-1' src='/image-23.png' /> */}
                                                    </div>
                                                    <p className='text-custom-grayColor font-normal text-xs'>{moment(item?.createdAt).format("MMM DD, YYYY")}</p>
                                                    {/* Oct 17, 2024 */}
                                                </div>
                                            </div>

                                            <p className='text-custom-blackColor font-normal text-base	pt-5'>{item?.description}</p>
                                            <div className='pt-5 flex gap-2'>
                                                {/* <IoIosStar className='text-black w-[15px] h-[15px]' />
                                            <IoIosStar className='text-black w-[15px] h-[15px]' />
                                            <IoIosStar className='text-black w-[15px] h-[15px]' />
                                            <IoIosStar className='text-black w-[15px] h-[15px]' />
                                            <IoIosStar className='text-black w-[15px] h-[15px]' /> */}
                                                <Box sx={{ width: 200, display: 'flex', alignItems: 'center' }}>
                                                    <Rating
                                                        name="text-feedback"
                                                        value={item?.rating}
                                                        readOnly
                                                        precision={0.5}
                                                        emptyIcon={<StarIcon style={{ opacity: 0.55 }} fontSize="inherit" />}
                                                    />
                                                    <Box className='text-black' sx={{ ml: 2 }}>{item?.rating}</Box>
                                                </Box>
                                            </div>
                                        </div>))}
                                </div>

                                {/* <p className='text-black font-normal text-base	pt-5'>I recommend the product.</p>
                                <div className='pt-5 flex justify-start items-center'>
                                    <img className='w-[44px] h-[44px] object-contain rounded' src='/image-9.png' />
                                    <p className='text-custom-grayColors font-normal text-xs underline underline-offset-8 ml-5'>adobes creative cloud 1 month subscription activation key ACC Subscription All Apps 2 devices</p>
                                </div> */}
                            </div>

                        </div>

                        <div className='bg-white rounded-[8px] boxShadow p-5 md:h-[650px]'>
                            <div className='flex justify-between items-center md:pb-5 pb-3 border-b border-b-custom-newOffWhite'>
                                <div>
                                    {/* <p className='text-custom-newBlackColor text-sm	font-normal'>Minimum order quantity: 1 piece</p> */}
                                    <p className='text-custom-blackColor md:text-xl text-base font-bold'>{constant?.currency}{productsId?.price}</p>
                                </div>
                                <div className='w-[46px] h-[46px] bg-custom-grayColorNew rounded-full flex justify-center items-center' onClick={addremovefavourite}>
                                    {!productsId?.favourite && <FaRegHeart className='text-black w-[23px] h-[23px]' />}
                                    {productsId?.favourite && <FaHeart className='text-red-700 w-[23px] h-[23px]' />}
                                </div>
                                {/* <img className='md:w-[46px] w-[23px] md:h-[46px] h-[23px]' src='/image-24.png' onClick={addremovefavourite} /> */}
                            </div>
                            <div className='md:pt-5 pt-3 md:pb-5 pb-3 border-b border-b-custom-newOffWhite'>
                                <p className='text-custom-newBlacks font-semibold text-lg'>{t("Quantity")}</p>
                                <div className='border border-custom-newOffWhite w-[100px] h-[30px] rounded-[15px] md:mt-5 mt-3 flex items-center'>
                                    <div className='h-[30px] w-[30px] bg-custom-newLightGrays rounded-[15px] flex justify-center items-center'
                                        onClick={() => {
                                            if (productsId.qty > 1) {
                                                productsId.qty = productsId.qty - 1;
                                                setVatTotal(((productsId.price * productsId.qty) / 100) * vat)
                                                productsId.total = (productsId?.price * productsId.qty).toFixed(2)
                                                setProductsId({ ...productsId })
                                            }
                                        }}>
                                        <IoRemoveSharp className='h-[15px] w-[15px] text-custom-newDarkBlack' />
                                    </div>
                                    <p className='text-custom-newDarkBlack text-base font-normal text-center mx-4'>{productsId?.qty || 0}</p>
                                    <div className='h-[30px] w-[30px] bg-white border border-custom-newOffWhite rounded-[15px] flex justify-center items-center'
                                        onClick={() => {
                                            setVatTotal(((productsId.price * (productsId.qty + 1)) / 100) * vat)
                                            productsId.total = (productsId?.price * (productsId.qty + 1)).toFixed(2)
                                            productsId.qty = productsId.qty + 1;
                                            setProductsId({ ...productsId })
                                        }}>
                                        <IoAddSharp className='h-[15px] w-[15px] text-custom-newDarkBlack' />
                                    </div>
                                </div>
                            </div>

                            {productsId.attributes?.some(
                                (attribute) => attribute.name === "color"
                            ) && <div className='border-b border-[#00000010] w-full md:pb-5 pb-3'>
                                    <p className='text-custom-newBlacks font-semibold text-lg md:pt-5 pt-3 pb-3'>{t("Select Colors")}</p>
                                    <div className='flex gap-2 flex-wrap'>
                                        {productsId?.varients?.map((item, i) => (
                                            <div key={i} className='md:w-[37px] w-[19px] md:h-[37px] h-[19px] rounded-full flex justify-center items-center border border-black' style={{ background: item?.color }} onClick={() => {
                                                item.selected.forEach(ele => {
                                                    ele.request = 0
                                                })
                                                setSelectedColor(item)
                                                setSelectedImageList(item?.image)
                                                setSelectedImage(item?.image[0])
                                            }}>
                                                {selectedColor?.color === item?.color && <FaCheck className='md:w-[18px] w-[11px] md:h-[15px] h-[8px] text-white' />}
                                            </div>
                                        ))}
                                    </div>
                                </div>}

                            {/* {user?.token && <div className='w-full'>
                                <div className='md:pt-5 pt-3'>
                                    <p className='text-custom-newBlacks font-semibold text-lg'>Shipping</p>
                                    <div className='flex justify-start items-center pt-2'>
                                        <TbCar className='text-black w-[24px] h-[24px]' />
                                        <p className='text-custom-newBlackColor font-normal text-sm	ml-2'>Ships from warehouse in <span className='font-bold'>CN</span></p>
                                    </div>
                                </div>
                                <div className='flex justify-between items-center pt-2'>
                                    <p className='text-custom-newBlackColor md:text-base text-sm font-semibold'>Seller's Shipping Method 1</p>
                                    <div className='flex justify-start items-center cursor-pointer'
                                        onClick={() => { setShowcart(true); profile() }}>
                                        <p className='text-custom-newBlacks text-sm font-normal underline underline-offset-4'>Change</p>
                                        <GrFormNext className='text-black h-[26px] w-[20px]' />
                                    </div>
                                </div>

                                <p className='text-custom-newBlackColor font-normal text-sm pt-2'>Free Shipping</p>
                                <p className='text-custom-newBlackColor font-normal md:text-base text-sm pt-2 pb-5 border-b border-b-custom-newOffWhite'>Estimated delivery by Nov 5-Nov 15</p>
                            </div>} */}

                            {showcart && <div className="fixed top-0 left-0 w-screen h-screen bg-black/30 flex justify-center items-center z-50">
                                <div className="relative w-[300px] md:w-[360px] h-auto  bg-white rounded-[15px] m-auto">
                                    <div className="absolute top-2 right-2 p-1 rounded-full  text-black w-8 h-8 cursor-pointer"
                                        onClick={() => { setShowcart(false) }}
                                    >
                                        <RxCrossCircled className="h-full w-full font-semibold " />
                                    </div>

                                    <form className='px-5 py-5' onSubmit={payment}>

                                        <p className='text-black font-bold text-2xl mb-5'>{t("Shipping Address")}</p>

                                        <div className='w-full'>
                                            <input className="bg-white w-full md:h-[50px] h-[40px] px-5 rounded-[10px] border border-custom-newGray font-normal  text-base text-black outline-none mb-5" type="text" placeholder={t("First Name")}
                                                required
                                                value={shippingAddressData?.firstName}
                                                onChange={(text) => {
                                                    setShippingAddressData({
                                                        ...shippingAddressData,
                                                        firstName: text.target.value,
                                                    });
                                                }}
                                            />
                                        </div>

                                        <div className='w-full'>
                                            <input className="bg-white w-full md:h-[50px] h-[40px] px-5 rounded-[10px] border border-custom-newGray font-normal  text-base text-black outline-none mb-5" type="text" placeholder={t("Address")}
                                                required
                                                value={shippingAddressData?.address}
                                                onChange={(text) => {
                                                    setShippingAddressData({
                                                        ...shippingAddressData,
                                                        address: text.target.value,
                                                    });
                                                }}
                                            />
                                        </div>

                                        <div className='w-full'>
                                            <input className="bg-white w-full md:h-[50px] h-[40px] px-5 rounded-[10px] border border-custom-newGray font-normal  text-base text-black outline-none mb-5" type="number" placeholder={t("Pin Code")}
                                                required
                                                value={shippingAddressData?.pinCode}
                                                onChange={(text) => {
                                                    setShippingAddressData({
                                                        ...shippingAddressData,
                                                        pinCode: text.target.value,
                                                    });
                                                }}
                                            />
                                        </div>

                                        <div className='w-full'>
                                            <input className="bg-white w-full md:h-[50px] h-[40px] px-5 rounded-[10px] border border-custom-newGray font-normal  text-base text-black outline-none mb-5" type="number" placeholder={t("Phone number")}
                                                required
                                                value={shippingAddressData?.phoneNumber}
                                                onChange={(text) => {
                                                    setShippingAddressData({
                                                        ...shippingAddressData,
                                                        phoneNumber: text.target.value,
                                                    });
                                                }}
                                            />
                                        </div>

                                        <div className='w-full'>
                                            <input className="bg-white w-full md:h-[50px] h-[40px] px-5 rounded-[10px] border border-custom-newGray font-normal  text-base text-black outline-none mb-5" type="text" placeholder={t("City")}
                                                required
                                                value={shippingAddressData?.city}
                                                onChange={(text) => {
                                                    setShippingAddressData({
                                                        ...shippingAddressData,
                                                        city: text.target.value,
                                                    });
                                                }}
                                            />
                                        </div>

                                        <div className='w-full'>
                                            <input className="bg-white w-full md:h-[50px] h-[40px] px-5 rounded-[10px] border border-custom-newGray font-normal  text-base text-black outline-none mb-5" type="text" placeholder={t("Country")}
                                                required
                                                value={shippingAddressData?.country}
                                                onChange={(text) => {
                                                    setShippingAddressData({
                                                        ...shippingAddressData,
                                                        country: text.target.value,
                                                    });
                                                }}
                                            />
                                        </div>

                                        <div className='flex md:justify-start justify-center'>
                                            <button className='bg-custom-gray w-full md:h-[50px] h-[40px] rounded-[5px] text-white font-normal text-base' type="submit">{t("Place Order")}</button>
                                        </div>

                                    </form>
                                </div>
                            </div>}

                            <div className='pt-5'>
                                <div className='flex justify-between items-center'>
                                    <p className='text-custom-newBlacks md:text-base text-sm font-normal'>{t("Item subtotal")}</p>
                                    <p className='text-custom-newBlacks text-sm font-normal'>{constant?.currency}{productsId.total}</p>
                                </div>
                                <div className='flex justify-between items-center pt-2'>
                                    <p className='text-custom-newBlacks md:text-base text-sm font-normal'>{t("Shipping total")}</p>
                                    <p className='text-custom-newBlacks text-sm font-normal'>{t("Free Shipping")}</p>
                                </div>
                                <div className='flex justify-between items-center pt-2'>
                                    <p className='text-custom-newBlacks md:text-base text-sm font-normal'>{t("VAT")}({vat}%)</p>
                                    <p className='text-custom-newBlacks text-sm font-normal'>{constant?.currency}{vatTotal.toFixed(2)}</p>
                                </div>
                                <div className='flex justify-between items-center pt-2'>
                                    <p className='text-custom-newBlacks md:text-base text-sm font-semibold'>{t("Total")}</p>
                                    <p className='text-custom-newBlacks text-sm font-semibold'>{constant?.currency}{(Number(productsId.total) + Number(vatTotal)).toFixed(2)}</p>
                                </div>
                            </div>

                            <div className='flex gap-5 mt-5'>
                                {user?.token && <button className='bg-custom-newDarkBlack w-full md:h-[50px] h-[40px] rounded-[24px] text-white font-semibold text-sm'
                                    // onClick={() => {
                                    //     if (user?.email) {
                                    //         // setShowcart(true)
                                    //         // profile()
                                    //         router.push('/payment')
                                    //     } else {
                                    //         props.toaster({ type: "success", message: 'Login required' });
                                    //         router.push(`/auth/signIn?from=cart`);
                                    //         return
                                    //     }
                                    // }}

                                    onClick={() => {
                                        // const d = cartData?.length > 0 ? cartData : []
                                        // const c = d.find(f => f._id === productsId?._id && f.selectedColor.color === selectedColor.color)
                                        // if (!c) {
                                        // console.log(d)
                                        // productsId.qty = 1
                                        if (selectedColor) {
                                            productsId.selectedColor = selectedColor
                                        }
                                        if (!productsId?.total) {
                                            productsId.total = productsId.price
                                        }
                                        // productsId.total = productsId.price * (productsId?.qty || 1)
                                        productsId.image = selectedImage
                                        // d.push(productsId)
                                        // setCartData(d)
                                        localStorage.setItem("singleCartDetail", JSON.stringify([productsId]));
                                        // } else {
                                        //     c.qty = c.qty + productsId.qty
                                        //     // setCartData(d)
                                        //     localStorage.setItem("singleCartDetail", JSON.stringify(d));
                                        // }
                                        router.push('/payment?from=details')
                                    }}

                                >{t("Start order")}</button>}
                                <button className='border border-custom-newDarkBlack w-full md:h-[50px] h-[40px] rounded-[24px] text-custom-blackColor font-semibold text-sm'
                                    onClick={() => {
                                        console.log(productsId?.qty)

                                        const d = cartData?.length > 0 ? cartData : []
                                        const c = d.find(f => f._id === productsId?._id && f.selectedColor.color === selectedColor.color)
                                        if (!c) {
                                            console.log(d)
                                            // productsId.qty = 1
                                            if (selectedColor) {
                                                productsId.selectedColor = selectedColor
                                            }
                                            if (!productsId?.total) {
                                                productsId.total = productsId.price
                                            }
                                            // productsId.total = productsId.price * (productsId?.qty || 1)
                                            productsId.image = selectedImage
                                            d.push(productsId)
                                            setCartData(d)
                                            localStorage.setItem("addCartDetail", JSON.stringify(d));
                                        } else {
                                            c.qty = c.qty + productsId.qty
                                            d.total = productsId.price * c?.qty
                                            setCartData(d)
                                            localStorage.setItem("addCartDetail", JSON.stringify(d));
                                        }
                                        router.push('/cart')
                                    }}>{t("Add to cart")}</button>
                            </div>

                        </div>

                    </div>
                </div>
            </section>

            {showPayment && <div className="fixed top-0 left-0 w-screen h-screen bg-black/30 flex justify-center items-center z-50">
                <div className="relative w-max h-auto  bg-white rounded-[15px] mx-auto">
                    <div className="absolute top-2 right-2 p-1 rounded-full  text-black w-8 h-8 cursor-pointer"
                        onClick={() => { setShowPayment(false) }}
                    >
                        <RxCrossCircled className="h-full w-full font-semibold " />
                    </div>
                    <div>
                        <Elements options={options} stripe={stripePromise} key={clientSecret}>
                            <CheckoutForm
                                price={productsId.price * productsId.qty.toFixed(2)}
                                loader={props.loader}
                                clientSecret={clientSecret}
                                currency={constant.currency}
                                url={`product-detail/${router?.query?.id}`}
                            />
                        </Elements>
                    </div>
                </div>
            </div>}

        </div>
    )
}

export default ProductDetail