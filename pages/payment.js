import { Api } from '@/services/service';
import React, { useContext, useEffect, useState } from 'react'
import { useRouter } from "next/router";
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
import { cartContext } from './_app';
const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_API_KEY);
import constant from '@/services/constant';
import { useTranslation } from "react-i18next";

function Payment(props) {
    const router = useRouter();
    const [profileData, setProfileData] = useState({})
    const [clientSecret, setClientSecret] = useState('');
    const [CartTotal, setCartTotal] = useState(0);
    const [cartData, setCartData] = useContext(cartContext);
    const [CartItem, setCartItem] = useState(0);
    const [vat, setVat] = useState(20);
    console.log(cartData)
    const { t } = useTranslation();

    useEffect(() => {
        if (router.query.clientSecret) {
            createProductRquest()
        }
    }, [router]);

    useEffect(() => {
        if (router.query.from === 'cart') {
            let cart = localStorage.getItem("addCartDetail");

            if (cart) {
                setCartTotal(0)
                setCartData(JSON.parse(cart));
            }
        } else {
            let cart = localStorage.getItem("singleCartDetail");
            if (cart) {
                setCartTotal(0)
                setCartData(JSON.parse(cart));
            }
        }


    }, [router.query.from]);

    console.log(cartData)

    useEffect(() => {
        if (cartData.length > 0) {
            const sumWithInitial = cartData.reduce(
                (accumulator, currentValue) => accumulator + (Number(currentValue?.price || 0) * Number(currentValue?.qty || 0)),
                0,
            );
            const sumWithInitial1 = cartData?.reduce(
                (accumulator, currentValue) => accumulator + Number(currentValue?.qty || 0),
                0,
            );
            setCartItem(sumWithInitial1)
            let v = (sumWithInitial / 100) * vat
            setCartTotal(v + sumWithInitial)
        }

    }, [cartData])

    useEffect(() => {
        if (!router.query.clientSecret) {
            getProfile()

        }
    }, []);

    useEffect(() => {
        console.log(CartTotal)
        if (CartTotal > 0 && !router.query.clientSecret && router.query.from) {
            payment()
        }

    }, [CartTotal])

    const getProfile = () => {
        props.loader(true);
        Api("get", "getProfile", "", router).then(
            (res) => {
                console.log("res================>", res);
                props.loader(false);

                if (res?.status) {
                    setProfileData(res.data?.shiping_address);
                    localStorage.setItem("shippingAddressData", JSON.stringify(res.data?.shiping_address));
                    // localStorage.setItem("addCartDetail", JSON.stringify(cartData));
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

    const createProductRquest = () => {
        // if (cartData?.length === 0) {
        //     props.toaster({ type: "warning", message: 'Your cart is empty' });
        //     return
        // }
        let data = []

        let cart = ''
        if (router.query.from === 'cart') {
            cart = localStorage.getItem("addCartDetail");
        } else {
            cart = localStorage.getItem("singleCartDetail");
        }
        let address = localStorage.getItem("shippingAddressData");
        let d = JSON.parse(cart)
        d.forEach(element => {
            data.push({
                product: element?._id,
                image: element?.selectedColor?.image || element?.image,
                color: element.selectedColor?.color,
                total: element.total,
                price: element.price,
                qty: element.qty,
                vat: (element.total / 100) * vat,
                seller_id: element.userid,
            })
        });
        let newData = {
            productDetail: data,
            total: CartTotal.toFixed(2),
            shiping_address: JSON.parse(address),
        }

        console.log(data)
        console.log(newData)
        props.loader(true);
        Api("post", 'createProductRquest', newData, router).then(
            (res) => {
                props.loader(false);
                console.log("res================>", res);
                if (res.status) {
                    setCartData([]);
                    setCartTotal(0);
                    localStorage.removeItem("addCartDetail");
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

    const payment = () => {
        // e.preventDefault();
        // localStorage.setItem("shippingAddressData", JSON.stringify(shippingAddressData));
        const cur = {
            "$": "USD",
            "£": "GBP",
            "€": "EUR"
        }

        const data = {
            price: CartTotal.toFixed(2),
            currency: 'EUR'
        };
        console.log(data);
        props.loader(true);
        Api("post", `poststripe`, data, router).then(
            (res) => {
                props.loader(false);
                console.log("Payment called", res);
                setClientSecret(res.clientSecret);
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
            <section className="bg-white w-full  relative flex flex-col justify-center items-center md:min-h-screen">
                <div className="mx-auto w-full md:px-10 px-5 md:pt-10 pt-5 md:pb-10 pb-5">
                    <div className='w-full'>
                        <p className='text-black text-2xl font-bold pb-5'>{t("Shipping")}</p>
                        <div className='md:flex justify-between items-center w-full'>
                            <div>
                                {profileData?.address && <p className='text-black  text-base font-normal'>{profileData?.address}, {profileData?.city}, {profileData?.country}, {profileData?.pinCode} </p>}
                            </div>
                            <button className='bg-custom-newDarkBlack w-[180px] md:h-[50px] h-[40px] rounded-[24px] text-white font-semibold text-sm md:mt-0 mt-5' onClick={() => { router.push('/shipping-address') }}>{profileData?.address ? t('Change Address') : t("Add Address")}</button>
                        </div>
                    </div>

                    {clientSecret && <div className='w-full mt-5'>
                        <Elements options={options} stripe={stripePromise} key={clientSecret}>
                            <CheckoutForm
                                price={CartTotal.toFixed(2)}
                                loader={props.loader}
                                clientSecret={clientSecret}
                                currency={constant.currency}
                                address={profileData?.address}
                                url={`payment`}
                            />
                        </Elements>
                    </div>}
                </div>
            </section>
        </div>
    )
}

export default Payment
