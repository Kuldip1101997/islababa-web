import React from 'react'
import { useTranslation } from "react-i18next";

function AboutUs() {
    const { t } = useTranslation();

    return (
        <div className="bg-white w-full">
            <section className="bg-white w-full  relative flex flex-col justify-center items-center">
                <div className="md:px-10 mx-auto w-full  px-5 md:pt-10 pt-5 md:pb-10 pb-5">
                    <p className='text-black text-2xl font-normal'>{t("About us")}</p>
                </div>
            </section>
        </div>
    )
}

export default AboutUs
