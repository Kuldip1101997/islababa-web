import { Api } from '@/services/service';
import React, { useEffect, useState } from 'react'
import { useTranslation } from "react-i18next";
import { useRouter } from "next/router";

function ShippingAddress(props) {
    const router = useRouter();
    const [shippingAddressData, setShippingAddressData] = useState({
        firstName: "",
        address: "",
        pinCode: "",
        phoneNumber: "",
        city: "",
        country: "",
    });
    const { t } = useTranslation();

    useEffect(() => {
        getProfile()
    }, []);

    const getProfile = () => {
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

    const submit = (e) => {
        e.preventDefault();
        props.loader(true);
        const data = {
            shiping_address: shippingAddressData
        };
        Api("post", "updateprofile", data, router).then(
            (res) => {
                console.log("res================>", res);
                props.loader(false);

                if (res?.status) {
                    props.toaster({ type: "success", message: "Your address submit successfully" });
                } else {
                    console.log(res?.data?.message);
                    props.toaster({ type: "error", message: res?.data?.message });
                }
            },
            (err) => {
                props.loader(false);
                console.log(err);
                props.toaster({ type: "error", message: err?.message });
            }
        );
    };

    return (
        <>
            {/* <div className="bg-white w-full">
                <section className="bg-white w-full  relative flex flex-col justify-center items-center">
                    <div className="mx-auto w-full md:px-10 px-5 md:pt-10 pt-5 md:pb-10 pb-5">

                        <form className='w-full' onSubmit={submit}>

                            <p className='text-black font-bold text-2xl mb-5'>{t("Shipping Address")}</p>

                            <div className='grid md:grid-cols-2 grid-cols-1 w-full gap-5'>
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
                            </div>

                            <div className='flex md:justify-start justify-center'>
                                <button className='bg-custom-gray w-full md:h-[50px] h-[40px] rounded-[5px] text-white font-normal text-base' type="submit">{t("Submit")}</button>
                            </div>

                            <div className='flex md:justify-start justify-center mt-5 gap-5'>
                                <button className='bg-custom-gray w-full md:h-[50px] h-[40px] rounded-[5px] text-white font-normal text-base' type="submit">{t("Submit")}</button>
                                <button className='bg-custom-gray w-full md:h-[50px] h-[40px] rounded-[5px] text-white font-normal text-base' type="submit">{t("Submit")}</button>
                            </div>

                        </form>

                    </div>
                </section>
            </div> */}

            <div className="bg-white w-full">
                <section className="bg-white w-full relative flex flex-col justify-center items-center">
                    <div className="max-w-7xl mx-auto w-full md:px-0 px-5 md:pt-10 pt-5 md:pb-10 pb-5">
                        <div className="bg-custom-lightGrayColors w-full rounded-[20px] border border-custom-darkGrayColor md:p-10 p-5">
                            <form className="grid md:grid-cols-3 grid-cols-1 w-full md:gap-5" onSubmit={submit}>
                                <div className='w-full'>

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
                                        <button className='bg-custom-gray w-full md:h-[50px] h-[40px] rounded-[5px] text-white font-normal text-base' type="submit">{t("Submit")}</button>
                                    </div>


                                </div>
                                <div className='flex flex-col justify-center items-center col-span-2'>
                                    <img className='w-full object-contain md:h-[454px] md:block hidden' src='/cartImg.png' />

                                    <div className='md:flex md:justify-start justify-center mt-5 gap-5 w-full'>
                                        <button type='button' className='bg-custom-gray w-full md:h-[50px] h-[40px] rounded-[5px] text-white font-normal text-base' onClick={() => { router.push('/') }}>{t("Return to store")}</button>
                                        <button type='button' className='bg-custom-gray w-full md:h-[50px] h-[40px] rounded-[5px] text-white font-normal text-base md:mt-0 mt-5' onClick={() => { router.push('/payment') }}>{t("Continue shopping")}</button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </section>
            </div>
        </>
    )
}

export default ShippingAddress
