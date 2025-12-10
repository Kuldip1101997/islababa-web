import React, { useState } from "react";
import { useRouter } from "next/router";
import { Api } from "@/services/service";
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { RiInstagramFill } from "react-icons/ri";
import moment from 'moment';
import { FaTiktok } from "react-icons/fa";
import { useTranslation } from "react-i18next";

function Footer(props) {
  const router = useRouter();
  const [userDetail, setUserDetail] = useState({
    subscriber: "",
  });

  const { t } = useTranslation();

  const addSubscriber = (e) => {
    e.preventDefault();
    const data = {
      email: userDetail?.subscriber,
    }
    props.loader(true);
    Api("post", "add-subscriber", data, router).then(
      (res) => {
        console.log("res================>", res);
        props.loader(false);

        if (res?.status) {
          setUserDetail({
            subscriber: "",
          });
          props.toaster({ type: "success", message: res?.data?.message });
        }
      },
      (err) => {
        props.loader(false);
        console.log(err);
        props.toaster({ type: "error", message: err?.data?.message });
      }
    );
  };

  return (
    <div>
      <div className="bg-custom-gray relative py-10">
        <div className="md:px-10  mx-auto h-full">
          <div className="grid md:grid-cols-5 grid-cols-1">
            <div className="text-white px-5 md:px-0 flex flex-col md:justify-start justify-center md:items-start items-center">
              <div className="py-5">
                <img
                  className="md:w-[134px]  object-cover  rounded-[5px] -mt-6"
                  src="/logo.png"
                  alt=""
                />
              </div>
              {/* <p className="text-white text-sm	font-normal pb-5 md:text-start text-center">Lorem ipsum dolor sit amet consectetur. Sollicitudin non donec quis sit morbi leo sed.</p> */}

              <div className="flex flex-row gap-3">
                <img className="h-[28px] w-[28px]" src="/instagram.png" />
                <img className="h-[28px] w-[28px]" src="/tiktok.png" />
              </div>
            </div>

            <div className="text-white px-5 md:px-0 flex flex-col md:justify-start justify-center md:items-center items-center col-span-3">
              <div className="flex flex-col md:items-start items-center">
                <p className="text-white text-base font-bold py-5 uppercase">{t("Quick Link")}</p>
                <p className="text-white text-base font-normal cursor-pointer pb-5" onClick={() => { router.push('/categories/all') }}>{t("Categories")}</p>
                <p className="text-white text-base font-normal cursor-pointer pb-5" onClick={() => { router.push('/get-in-touch') }}>{t("Get In Touch")}</p>
                <p className="text-white text-base font-normal cursor-pointer" onClick={() => { router.push('/about-us') }}>{t("About us")}</p>

              </div>
            </div>

            <div className="text-white px-5 md:px-0">
              <p className="text-white text-base font-bold py-5 w-full md:text-start text-center uppercase">{t("Resources")}</p>
              <p className="text-white text-base font-normal cursor-pointer pb-5 md:text-start text-center" onClick={() => { router.push('/faq') }}>{t("FAQ")}</p>
              <p className="text-white text-base font-normal cursor-pointer pb-5 md:text-start text-center" onClick={() => { router.push('/terms-condition') }}>{t("Terms and conditions")}</p>
              <p className="text-white text-base font-normal cursor-pointer md:text-start text-center" onClick={() => { router.push('/privacy-policy') }}>{t("Privacy policies")}</p>
            </div>
          </div>
        </div>

        <div className="md:px-10 mx-auto h-full md:pb-0 pb-14"></div>
      </div>
    </div>
  );
}

export default Footer;
