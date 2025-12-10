import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { TiArrowSortedUp } from "react-icons/ti";
import { useContext } from "react";
import { cartContext, languageContext, userContext } from "@/pages/_app";
import Swal from "sweetalert2";
// import * as rdd from "react-device-detect";
import { LuLogIn } from "react-icons/lu";
import { Api } from "@/services/service";
import { FaSortUp } from "react-icons/fa";
import { FaSortDown } from "react-icons/fa";
import { MdNavigateNext } from "react-icons/md";
import { IoIosArrowDown } from "react-icons/io";
// import { MdNavigateNext } from "react-icons/md";
import { IoLocation } from "react-icons/io5";
import { Drawer, Typography, IconButton, Button } from '@mui/material';
import { FaCircleChevronDown } from "react-icons/fa6";
import { FaCircleChevronUp } from "react-icons/fa6";
import FormControl from '@mui/material/FormControl';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import { IoIosSearch } from "react-icons/io";
import Categoriess from "./Categoriess";
import ProductCard from "./ProductCard";
import Badge from '@mui/material/Badge';
import { useTranslation } from "react-i18next";

const Navbar = (props) => {
  console.log(props)
  const [navbar, setNavbar] = useState(false);
  const [showHover, setShowHover] = useState(true);
  const [showSub, setShowSub] = useState("");
  const router = useRouter();
  const [user, setUser] = useContext(userContext);
  const [cartData, setCartData] = useContext(cartContext);
  console.log(user)
  const [services, setServices] = useState([]);
  const [list, setList] = useState([
    { href: "/profile", title: "Profile" },
    { href: "/history", title: "History" },
  ]);
  const [currentCity, setCurrentCity] = useState('');
  // const [commonCity, setCommonCity] = useContext(cityContext)
  // const [initial, setInitial] = useContext(Context)
  // const [mobile, setMobile] = useState(false);

  // useEffect(() => {
  //   setMobile(rdd.isMobile);
  //   if (rdd.isBrowser) {
  //     setToggleDrawer(true);
  //   }
  // }, [mobile]);

  const [showCategory, setShowCategory] = React.useState(false);
  const [showCategory1, setShowCategory1] = React.useState(false);
  const [openData, setOpenData] = React.useState(false);
  const [openColor, setOpenColor] = React.useState(false);
  const [openPrice, setOpenPrice] = React.useState(false);
  const [openBrand, setOpenBrand] = React.useState(false);
  const [openGender, setOpenGender] = React.useState(false);

  const inputRef1 = useRef(null);
  const inputRef2 = useRef(null);
  const [serchData, setSearchData] = useState('')
  const [productsList, setProductsList] = useState([]);

  const [lang, setLang] = useState(null);
  const [globallang, setgloballang] = useContext(languageContext);
  const { i18n } = useTranslation();
  const { t } = useTranslation();

  useEffect(() => {
    getCategory()
  }, [])

  const getproductByCategory = async (text) => {
    let parmas = {}
    let url = `productsearch?key=${text}`

    Api("get", url, "", router, parmas).then(
      (res) => {
        props.loader(false);
        console.log("res================>", res);
        setProductsList(res.data)
      },
      (err) => {
        props.loader(false);
        console.log(err);
        props.toaster({ type: "error", message: err?.message });
      }
    );
  };



  const closeDrawer = async () => {
    setShowCategory(false);
  }

  const openDrawer = async () => {
    setShowCategory(true)
  };


  const closeDrawer1 = async () => {
    inputRef1.current.blur();
    setTimeout(() => {
      setShowCategory1(false);
    }, 500);
  }

  const getCategory = async () => {
    props.loader(true);
    Api("get", "getCategory", "", router).then(
      (res) => {
        props.loader(false);
        console.log("res================>", res);
        const d = []
        res.data.forEach(element => {
          d.push({
            href: `/categories?cat_id=${element._id}`, title: element?.name
          })
        });
        setServices(d);
      },
      (err) => {
        props.loader(false);
        console.log(err);
        props.toaster({ type: "error", message: err?.message });
      }
    );
  };

  const menuItems = [
    {
      href: `/`,
      title: "Home",
      sub: false,
    },
    {
      href: "/categories",
      title: "Categories",
      sub: true,
      list: services,
    },
    {
      href: "/blogs",
      title: "Blogs",
      sub: false,
    },
    {
      href: "/custom-made",
      title: "Custom made",
      sub: false,
    },
    {
      href: "/contact",
      title: "Contact us",
      sub: false,
    },
  ];

  useEffect(() => { }, [user])
  console.log(props?.user);

  function handleClick(idx) {
    try {
      setLang(idx);
      const language = idx || "en";
      console.log(language);
      i18n.changeLanguage(language);
      setgloballang(language);
      localStorage.setItem("LANGUAGE", language);
    } catch (err) {
      console.log(err.message);
    }
  }

  return (
    <nav className="flex flex-col justify-center  md:h-[234px] min-h-max h-auto drop-shadow-md bg-white w-full z-50 md:p-0 p-3">
      {/* h-24 */}

      {/* <div className="bg-custom-orange w-full h-[60px] md:flex hidden">
        <div className="relative">
          <img className="ml-[200px]" src="/image.png" />
          <img className="absolute top-[10px] left-[350px]" src="/image-2.png" />
          <p className="text-white font-bold text-[26px] absolute top-[12px] left-[500px]">SAVE FOR SURE</p>
          <p className="text-2xl text-white font-normal absolute top-[15px] left-[750px]">Lowest prices in 90 days</p>
        </div>
        <div className="relative">
          <img className="-ml-[31px] h-[60px]" src="/image-1.png" />
          <button className="bg-white h-[30px] w-[130px] rounded-[20px] absolute top-[13px] left-[10px] text-custom-red font-semibold text-base" onClick={() => router.push('/categories')}>View more</button>
        </div>
      </div> */}

      <div className="bg-custom-orange w-full justify-center h-[60px] md:flex hidden">
        <div className="relative flex justify-center">
          <img className="" src="/image.png" />
          {/* <img className="absolute top-[10px] left-[350px]" src="/image-2.png" /> */}
          <p className="text-white font-bold text-[26px] w-full flex justify-center absolute top-[12px] left-[10px]">{t("SAVE FOR SURE")}<span className="text-2xl leading-0 text-white font-normal ml-10 "> {t("Lowest prices in 90 days")}</span></p>
        </div>
        <div className="relative">
          <img className="-ml-[31px] h-[60px]" src="/image-1.png" />
          {/* <button className="bg-white h-[30px] w-[130px] rounded-[20px] absolute top-[13px] left-[10px] text-custom-red font-semibold text-base" onClick={() => router.push('/categories')}>View more</button> */}
        </div>
      </div>

      <div className="bg-white w-full h-[130px] md:block hidden">
        <div className="md:px-10 mx-auto w-full">

          <div className="pt-10 pb-5 flex">
            <img className="w-[134px] h-[32px] cursor-pointer" src="/logo.png" onClick={() => { router.push('/') }} />

            <div className="w-full flex justify-center items-center">
              <div className="border border-custom-darkRed rounded-[20px] h-[38px] w-[860px] ml-10 flex justify-start items-center overflow-hidden"
              // onClick={() => {
              //   setShowCategory1(true)
              //   setTimeout(() => {
              //     inputRef2.current.focus();
              //   }, 200);
              // }}
              >
                {/* <p type="text" ref={inputRef1} placeholder="Search for products..."
                  className="bg-white  justify-start items-center px-5 h-10 w-full rounded-[62px] outline-none md:flex hidden text-black text-xs font-normal"
                > {serchData || t("Search for products...")}</p> */}
                <input className="outline-none pl-5 text-xs font-normal text-black w-full" type="search" placeholder={t("Search for products...")} value={serchData}
                  onChange={(text) => {
                    setSearchData(text.target.value);
                  }} />
                <button className="text-white font-semibold text-sm	bg-custom-darkRed h-full w-[140px]" onClick={() => { router.push(`/search/${serchData}`) }}>{t("Search")}</button>
              </div>
            </div>

            {/* <div>
              <p type="text" ref={inputRef1} placeholder="Search for products..."
                onClick={() => {
                  setShowCategory1(true)
                  setTimeout(() => {
                    inputRef2.current.focus();
                  }, 200);
                }}

                className="bg-custom-clientLightGray  justify-start items-center px-5 h-10 w-[300px] rounded-[62px] outline-none md:flex hidden text-black"
              > {serchData || 'Search for products...'}</p>
            </div> */}

            <div className="flex justify-start items-center ml-10">
              {user?.token === undefined && (<p className="text-[#00000080] text-[10px] font-normal cursor-pointer " onClick={() => { router.push('/auth/signIn') }}>{t("Sign in join for free")}</p>)}
              {/* {user?.token === undefined && (<p className="text-[#00000080] text-[10px] font-normal cursor-pointer" onClick={() => { router.push('/auth/signIn') }}>{t("Sign in")} <br />{t("join for free")}</p>)} */}
              {user?.token !== undefined && (

                <div className="bg-custom-gray text-white  h-[40px] w-[40px] rounded-full  items-center justify-center md:justify-self-end cursor-pointer md:flex hidden relative group"
                  onClick={() => { setShowHover(true) }}
                >
                  <p className="font-bold text-white text-base	text-center capitalize">
                    {user?.username
                      ?.charAt(0)
                      .toUpperCase()}
                  </p>
                  {showHover && (

                    <div
                      className={` lg:absolute top-4 right-0 lg:min-w-[250px] group-hover:text-black   hidden group-hover:lg:block hover:lg:block md:z-40`}
                    >
                      <div className="bg-custom-gray  lg:shadow-inner z-10 rounded-md lg:mt-8 shadow-inner">
                        <TiArrowSortedUp
                          className={`group-hover:lg:block lg:hidden h-5 w-5 text-custom-gray  absolute top-5 right-0`}
                        />
                        <ul>
                          {user?.type === 'SELLER' && !user?.store && <li className="px-5 py-2 shadow-inner feature1 border-b-2 border-white">
                            <Link
                              href={"/store-create"}
                              onClick={() => {
                                setShowHover(false);
                              }}
                              className="block px-5  py-1  pl-0  text-white text-left font-semibold text-base"
                              aria-current="page"
                            >
                              {t("Create Store")}
                            </Link>
                          </li>}

                          {user?.type === 'SELLER' && user?.store && <li className="px-5 py-2 shadow-inner feature1 border-b-2 border-white">
                            <Link
                              href={"https://main.d3u137s4z5bz92.amplifyapp.com/"}
                              target="_blank"
                              onClick={() => {
                                setShowHover(false);
                              }}
                              className="block px-5  py-1  pl-0  text-white text-left font-semibold text-base"
                              aria-current="page"
                            >
                              {t("My Store")}
                            </Link>
                          </li>}

                          <li className="px-5 py-2 shadow-inner feature1 border-b-2 border-white">
                            <Link
                              href={"/favourite"}
                              // target="_blank"
                              onClick={() => {
                                setShowHover(false);
                              }}
                              className="block px-5  py-1  pl-0  text-white text-left font-semibold text-base"
                              aria-current="page"
                            >
                              {t("My Favourite")}
                            </Link>
                          </li>

                          <li className="px-5 shadow-inner feature1  py-2">
                            <div
                              onClick={() => {
                                Swal.fire({
                                  title: "Are you sure?",
                                  text: "Do you want to signout?",
                                  icon: "warning",
                                  showCancelButton: true,
                                  cancelButtonColor: "#d33",
                                  confirmButtonText: "Yes",
                                  cancelButtonText: "No",
                                }).then(function (result) {
                                  if (result.isConfirmed) {
                                    setUser({})
                                    setShowHover(false);
                                    localStorage.removeItem(
                                      "userDetail"
                                    );
                                    localStorage.removeItem("token");
                                    router.push('/auth/signIn')
                                  }
                                })
                              }}

                              className="block px-5 py-1  pl-0 text-white text-left font-semibold text-base"
                              aria-current="page"
                            >
                              {t("Sign out")}
                            </div>
                          </li>
                        </ul>
                      </div>
                    </div>
                  )}

                </div>
              )}
              <div className="flex flex-col justify-center items-center mx-10 cursor-pointer" onClick={() => { router.push('/orders') }}>
                <img className="w-[20px] h-[20px]" src="/order-icon.png" />
                <p className="text-[#00000080] text-[10px] font-normal pt-1">{t("Orders")}</p>
              </div>

              <div className="flex flex-col justify-center items-center cursor-pointer" onClick={() => { router.push('/cart') }}>
                <Badge badgeContent={cartData.length} color="primary">
                  <img className="w-[20px] h-[20px]" src="/shopping-cart.png" />
                </Badge>
                <p className="text-[#00000080] text-[10px] font-normal pt-1">{t("Cart")}</p>
              </div>
            </div>
          </div>

          <div className="border-t border-t-[#D6B6B666] flex justify-between items-center pt-1">
            {/* pt-1 */}
            <div className="flex justify-center items-center">
              {!showCategory && <img className="w-[24px] h-[24px]" src="/list.png" onClick={openDrawer} />}
              <p className="text-black font-normal text-xs ml-3">{t("Categories")}</p>
              {/* <IoIosArrowDown className="ml-3 text-[#00000080] w-[20px] h-[20px" /> */}
            </div>

            <Drawer open={showCategory} onClose={closeDrawer} >
              <div className='w-[310px] relative'>
                <div className="flex items-center justify-between border-b border-custom-newLightGray p-5">
                  <p className='text-black text-2xl font-normal'>{t("Categories")}</p>
                  <IconButton variant="text" color="blue-gray" onClick={closeDrawer}>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                      stroke="currentColor"
                      className="h-5 w-5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </IconButton>
                </div>
                <div className="pb-[70px]  p-5">
                  <Categoriess setShowCategory={setShowCategory} />
                </div>
              </div>

            </Drawer>

            <div className="flex">
              <select className="bg-white w-full px-5  font-normal text-xs text-black outline-none" type="text" placeholder="English"
                value={lang}
                onChange={(e) => handleClick(e.target.value)}
              >
                <option value={"en"}>English</option>
                <option value={"fr"}>French</option>
              </select>
            </div>

          </div>
        </div >
      </div>

      <div className='bg-custom-lightBlue h-[44px] md:flex justify-center items-center hidden cursor-pointer' onClick={() => { router.push('/faq') }}>
        <div className="md:px-10 mx-auto w-full flex justify-center items-center">
          <div className="w-[24px] h-[24px] rounded-full bg-custom-blue flex justify-center items-center">
            <IoLocation className="text-white h-4 w-4" />
          </div>
          <p className="text-black text-sm font-normal ml-5 cursor-pointer">{t("See FAQs if you have any kind of Questions and doubts.")}</p>
          <div className="ml-20 flex justify-center items-center">
            <p className="text-black text-sm font-normal">{t("Learn more")}</p>
            <MdNavigateNext className="text-[#00000080] w-[20px] h-[20px" />
          </div>
        </div>
      </div>

      {/* mobile view */}
      <div className='md:hidden flex flex-row justify-between items-center gap-5'>
        <img className="w-[134px] h-[38px] cursor-pointer object-contain" src="/logo.png" onClick={() => { router.push('/') }} />
        {/* <div className="border border-custom-darkRed rounded-[20px] h-[38px] w-full ml-5 flex justify-start items-center overflow-hidden">
          <IoIosSearch className="w-5 h-5 text-[#00000060] ml-2" />
          <input className="outline-none pl-2 text-xs font-normal text-black w-full" type="search" placeholder="What are you looking for..." />
        </div> */}
        <div className="border border-custom-darkRed rounded-[10px] h-[38px] w-[38px] flex justify-center items-center overflow-hidden" ref={inputRef1} onClick={() => {
          setShowCategory1(true)
          setTimeout(() => {
            inputRef2.current.focus();
          }, 200);
        }}>
          <IoIosSearch className="w-5 h-5 text-[#00000060]" />
          {/* <p type="text" ref={inputRef1} placeholder="Search for products..."
            onClick={() => {
              setShowCategory1(true)
              setTimeout(() => {
                inputRef2.current.focus();
              }, 200);
            }}

            className="bg-white min-w-32 justify-start items-center px-3 h-10 w-full rounded-[62px] outline-none flex  text-black text-[11px] font-normal"
          > {serchData || t("Search for products...")}</p> */}
        </div>

      </div>
      {/* mobile view */}


      {/* <div className="flex  max-w-7xl  mx-auto w-full justify-between items-center ">
        <div className="container flex  flex-wrap items-center justify-between mx-auto "> */}

      {/* <div className="flex justify-center items-center lg:order-2 order-1 ">
            <div className={`flex justify-center items-center `}>
              <Link href={"/"}>
                <img
                  className="md:w-[150px] w-[80px] object-cover md:-mt-6 -mt-2"
                  src="/logo.png"
                  alt=""
                />
              </Link>
            </div>
          </div> */}

      {/* <div className="lg:hidden flex order-1">
            <button
              onClick={() => setNavbar(!navbar)}
              data-collapse-toggle="navbar-sticky"
              type="button"
              className="inline-flex items-center p-2 text-sm text-gray-500 rounded-lg lg:hidden  focus:outline-none focus:ring-2"
              aria-controls="navbar-sticky"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              <svg
                className="w-6 h-6 bg-black"
                aria-hidden="true"
                fill="white"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                  clipRule="evenodd"
                ></path>
              </svg>
            </button>
          </div> */}

      {/* <div className="flex justify-between  w-full lg:w-auto lg:order-2 order-4 ">
            <div
              className={`flex-1 justify-self-center  lg:block pb-0 lg:mt-0 ${navbar ? "block" : "hidden"
                }`}
            >
              <ul className="flex lg:items-center flex-col items-start p-2 mt-1  rounded-lg bg-white lg:flex-row lg:space-x-12 lg:mt-0 lg:text-sm lg:font-medium lg:border-0  lg:pl-0 pl-3">
                {menuItems.map((menu, i) => (
                  <li key={i}>
                    {menu?.sub ? (
                      <div className="group relative">
                        <div
                          className="flex md:text-md  font-nunito font-normal  xl:text-lg py-1  pl-0 text-black   md:text-center   relative group items-center AbrilFatface"
                          onClick={() => {
                            if (showSub === menu?.title) {
                              setShowSub("");
                            } else {
                              setShowSub(menu.title);
                            }
                          }}
                          aria-current="page"
                        >
                          {menu.title === "Account" ? (
                            <>
                              {props?.user?.token !== undefined && (
                                <div className="flex justify-center items-center h-10 w-10 bg-black rounded-full mr-5 ">
                                  <p className="text-white">
                                    {props?.user?.username
                                      ?.charAt(0)
                                      .toUpperCase()}
                                  </p>
                                </div>
                              )}
                            </>
                          ) : (
                            menu.title
                          )}
                          {<FaSortDown className="text-custom-clientGray ml-2 " />}
                        </div>
                        {menu?.sub && showHover && (
                          <div>
                            <div
                              className={`lg:absolute top-5 left-0 lg:min-w-[300px] group-hover:text-black   hidden group-hover:lg:block hover:lg:block z-50 ${showSub === menu?.title
                                ? "group-hover:block hover:block"
                                : "group-hover:hidden hover:hidden"
                                }`}
                            >
                              <div className="bg-black py-0 lg:shadow-inner z-10 rounded-md lg:mt-8">
                                {menu.title === 'Account' && <ul>
                                  {menu?.list?.map((item) => (
                                    <li key={item?.title}>
                                      {item?.title === "Signout" ? (
                                        <div
                                          onClick={() => {
                                            Swal.fire({
                                              title: "Are you sure?",
                                              text: "Do you want to signout?",
                                              icon: "warning",
                                              showCancelButton: true,
                                              cancelButtonColor: "#d33",
                                              confirmButtonText: "Yes",
                                              cancelButtonText: "No",
                                            }).then(function (result) {
                                              if (result.isConfirmed) {
                                                setNavbar(!navbar);
                                                props.setUser({});
                                                setShowHover(false);
                                                setTimeout(() => {
                                                  setShowHover(true);
                                                }, 1000);
                                                localStorage.removeItem(
                                                  "userDetail"
                                                );
                                                localStorage.removeItem("token");
                                                router.push('/')
                                              }
                                            })
                                          }}
                                          className="block font-nunito font-semibold hover:font-bold md:text-md cursor-pointer  text-lg py-1  pl-0  text-black   text-left "
                                        >
                                          {item.title}
                                        </div>
                                      ) : (
                                        <Link
                                          href={item?.href}
                                          onClick={() => {
                                            setNavbar(!navbar);
                                            setShowHover(false);
                                            setTimeout(() => {
                                              setShowHover(true);
                                            }, 1000);
                                          }}
                                          className="block font-nunito font-semibold hover:font-bold md:text-md  text-lg py-1  pl-0  text-black   text-left"
                                          aria-current="page"
                                        >
                                          {item.title}
                                        </Link>
                                      )}
                                    </li>
                                  ))}
                                </ul>}
                                {menu.title === 'Categories' && <ul>
                                  {menu?.list?.map((item) => (
                                    <li key={item?.title} className="border-b-2 border-white px-5">
                                      <Link
                                        href={item?.href}
                                        onClick={() => {
                                          setNavbar(!navbar);
                                          setShowHover(false);
                                          setTimeout(() => {
                                            setShowHover(true);
                                          }, 1000);
                                        }}
                                        className="block font-nunito font-semibold hover:font-bold md:text-md  text-base md:py-3 py-1  pl-0  text-white   text-left"
                                        aria-current="page"
                                      >
                                        {item.title}

                                      </Link>

                                    </li>
                                  ))}
                                </ul>}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      <Link
                        href={menu.href}
                        onClick={() => setNavbar(!navbar)}
                        className="block text-md font-nunito font-normal xl:text-lg py-1  pl-0  text-black   md:text-center   AbrilFatface"
                        aria-current="page"
                      >
                        {menu.title}
                      </Link>
                    )}
                  </li>
                ))}

                {list.map((menu, i) => (
                  <li key={i} className="md:hidden block">
                    {menu?.sub ? (
                      <div className="group relative">
                        <div
                          className="flex md:text-md  font-nunito font-semibold hover:font-bold  xl:text-lg py-1  pl-0 text-white  hover:text-[#92C0E9] md:text-center   relative group items-center"
                          onClick={() => {
                            if (showSub === menu?.title) {
                              setShowSub("");
                            } else {
                              setShowSub(menu.title);
                            }
                          }}
                          aria-current="page"
                        >

                          {menu.title}


                        </div>

                      </div>
                    ) : (
                      <Link
                        href={menu.href}
                        onClick={() => setNavbar(!navbar)}
                        className="block text-md font-nunito font-semibold hover:font-bold xl:text-lg py-1  pl-0  text-black   md:text-center   inter"
                        aria-current="page"
                      >
                        {menu.title}
                      </Link>
                    )}
                  </li>

                ))}
                <li className="feature1  md:hidden block">
                  <div
                    onClick={() => {
                      Swal.fire({
                        title: "Are you sure?",
                        text: "Do you want to signout?",
                        icon: "warning",
                        showCancelButton: true,
                        cancelButtonColor: "#d33",
                        confirmButtonText: "Yes",
                        cancelButtonText: "No",
                      }).then(function (result) {
                        if (result.isConfirmed) {
                          setNavbar(!navbar);
                          setUser({})
                          setShowHover(false);
                          localStorage.removeItem(
                            "userDetail"
                          );
                          localStorage.removeItem("token");
                          router.push('/auth/signIn')
                        }
                      })
                    }}

                    className="block px-5  py-1 pl-0  text-black text-left font-semibold text-base"
                    aria-current="page"
                  >
                    {("Sign Out")}
                  </div>
                </li>
                <div className="flex justify-center items-center">
                  <input type="text" placeholder="Search for products..." className="bg-custom-clientLightGray px-5 h-10 w-[300px] rounded-[62px] outline-none md:block hidden text-black" />
                  <img className="w-[22px] h-[22px] ml-5 text-black md:block hidden" src="/image.png" onClick={() => { router.push('/cart') }} />
                  {user?.token && <div className="bg-black text-white  h-[40px] w-[40px] rounded-full  items-center justify-center md:justify-self-end cursor-pointer md:flex hidden relative group ml-5"
                    onClick={() => { setShowHover(true) }}
                  >
                    <p className="font-bold text-white text-base	text-center capitalize">
                      {user?.username
                        ?.charAt(0)
                        .toUpperCase()}
                    </p>
                    {showHover && (

                      <div
                        className={` lg:absolute top-4 right-0 lg:min-w-[250px] group-hover:text-black   hidden group-hover:lg:block hover:lg:block md:z-40`}
                      >
                        <div className="bg-black  lg:shadow-inner z-10 rounded-md lg:mt-8 shadow-inner">
                          <TiArrowSortedUp
                            className={`group-hover:lg:block lg:hidden h-5 w-5 text-black  absolute top-5 right-0`}
                          />
                          <ul>
                            <li className="px-5 py-2 shadow-inner feature1 border-b-2 border-white">
                              <Link
                                href={"/profile"}
                                onClick={() => {
                                  setShowHover(false);
                                }}
                                className="block px-5  py-1  pl-0  text-white text-left font-semibold text-base"
                                aria-current="page"
                              >
                                {("Profile")}
                              </Link>
                            </li>

                            <li className="px-5 py-2 shadow-inner feature1 border-b-2 border-white">
                              <Link
                                href={"/history"}
                                onClick={() => {
                                  setShowHover(false);
                                }}
                                className="block px-5 py-1 pl-0 text-white text-left font-semibold text-base"
                                aria-current="page"
                              >
                                {("History")}
                              </Link>
                            </li>

                            <li className="px-5 shadow-inner feature1  py-2">
                              <div
                                onClick={() => {
                                  Swal.fire({
                                    title: "Are you sure?",
                                    text: "Do you want to signout?",
                                    icon: "warning",
                                    showCancelButton: true,
                                    cancelButtonColor: "#d33",
                                    confirmButtonText: "Yes",
                                    cancelButtonText: "No",
                                  }).then(function (result) {
                                    if (result.isConfirmed) {
                                      setUser({})
                                      setShowHover(false);
                                      localStorage.removeItem(
                                        "userDetail"
                                      );
                                      localStorage.removeItem("token");
                                      router.push('/auth/signIn')
                                    }
                                  })
                                }}

                                className="block px-5 py-1  pl-0 text-white text-left font-semibold text-base"
                                aria-current="page"
                              >
                                {("Sign Out")}
                              </div>
                            </li>
                          </ul>
                        </div>
                      </div>
                    )}

                  </div>
                  }
                  {!user?.token &&
                    <div className="bg-black text-white  h-[40px] w-[40px] rounded-full md:flex justify-center items-center hidden ml-5" onClick={() => { router.push("/auth/signIn") }}>
                      <LuLogIn className="text-white text-xl" />
                    </div>
                  }
                </div>
              </ul>
            </div>
          </div> */}

      {/* </div>
      </div> */}

      <Drawer open={showCategory1} anchor="top" onClose={closeDrawer1} >
        <div className='md:px-10 mx-auto w-full  relative'>
          {/* <div className="flex items-center justify-between border-b border-custom-newLightGray md:px-0 px-5 py-5 gap-5">
            <input type="text"
              ref={inputRef2}
              value={serchData}
              onChange={(text) => {
                setSearchData(text.target.value);
                if (text.target.value) {
                  getproductByCategory(text.target.value)
                } else {
                  setProductsList([])
                }
              }}
              placeholder={t("Search for products...")}
              className="bg-custom-lightGray px-5 h-10 w-full rounded-[62px] outline-none  text-black" />
            <IconButton variant="text" color="blue-gray" onClick={() => { setShowCategory1(false); setSearchData('') }}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="h-5 w-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </IconButton>

          </div> */}

          <div className="md:px-0 px-5 py-5 flex justify-start items-center gap-5">
            <div className="flex items-center justify-start border border-custom-newLightGray rounded-[20px] h-[38px] w-full gap-5 overflow-hidden">
              {/* <div className="border border-custom-darkRed rounded-[20px] h-[38px] w-[860px] ml-10 flex justify-start items-center overflow-hidden"> */}
              <input className="outline-none pl-5 text-xs font-normal text-black w-full" type="search" placeholder={t("Search for products...")}
                ref={inputRef2}
                value={serchData}
                onChange={(text) => {
                  setSearchData(text.target.value);
                }} />
              <button className="text-white font-semibold text-sm	bg-custom-darkRed h-full w-[140px]" onClick={() => { router.push(`/search/${serchData}`); setShowCategory1(false); setSearchData(''); }}>{t("Search")}</button>
            </div>
            <IconButton variant="text" color="blue-gray" onClick={() => { setShowCategory1(false); setSearchData('') }}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="h-5 w-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </IconButton>
          </div>

          {/* <div>
            <section className="w-full ">
              <div className="mx-auto w-full md:px-0 px-5 md:py-5 py-5">
                <p className="md:text-[48px] text-2xl text-black font-normal text-center">{t("Products")}</p>
                <div className="md:py-10 py-5 grid md:grid-cols-4 grid-cols-1 gap-5 w-full">
                  {productsList.map((item, i) => (
                    <div key={i} className="w-full" onClick={() => { setShowCategory1(false); setSearchData(''); setProductsList([]) }}>
                      <ProductCard item={item} i={i} url={`/product-detail/${item?.slug}`
                      } />
                    </div>
                  ))}
                </div>
                {productsList?.length === 0 && <p className="text-2xl text-black font-normal text-center">{t("No Products")}</p>}
              </div>
            </section>
          </div> */}


        </div>

      </Drawer>
    </nav >
  );
};

export default Navbar;
