import ProductCard from '@/components/ProductCard'
import React, { useEffect, useState } from 'react'
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import { MdNavigateNext } from "react-icons/md";
import Stack from '@mui/material/Stack';
import Pagination from '@mui/material/Pagination';
import { Api } from '@/services/service';
import { useRouter } from 'next/router';
import FormControl from '@mui/material/FormControl';
import { FaCircleChevronDown } from "react-icons/fa6";
import { FaCircleChevronUp } from "react-icons/fa6";
import { useTranslation } from "react-i18next";
import InfiniteScroll from "react-infinite-scroll-component";

const limit = 6

const sortByData = [
    {
        name: 'Featured',
        value: 'featured'
    },
    {
        name: 'Best selling',
        value: 'is_top'
    },
    {
        name: 'Alphabetically, A-Z',
        value: 'a_z'
    },
    {
        name: 'Alphabetically, Z-A',
        value: 'z_a'
    },
    {
        name: 'Price, low to high',
        value: 'low'
    },
    {
        name: 'Price, high to low',
        value: 'high'
    },
    {
        name: 'Date, old to new',
        value: 'old'
    },
    {
        name: 'Date, new to old',
        value: 'new'
    },
]

function Categories(props) {
    const router = useRouter()
    console.log(router)
    const [productList, SetProductList] = useState([])
    const [category, setCategory] = useState({})
    const [categoryList, SetCategoryList] = useState([])
    const [selectedCategories, setSelectedCategories] = useState('')
    const [selectedSortBy, setSelectedSortBy] = useState('')
    const [openData, setOpenData] = useState(false);
    const [openCategory, setOpenCategory] = useState(false)
    const { t } = useTranslation();
    const [hasMore, setHasMore] = useState(true)
    const [page, setPage] = useState(1)

    useEffect(() => {
        // if (category?._id) {
        SetProductList([])
        getproductByCategory(router?.query?.cat_id, 1)
        setSelectedCategories(router?.query?.cat_id)
        // }
    }, [router])

    useEffect(() => {
        getCategory()
    }, [])


    useEffect(() => {
        if (selectedCategories) {
            getproductByCategory(selectedCategories, 1)
        }
    }, [selectedSortBy])

    const getCategory = async (cat) => {
        props.loader(true);
        Api("get", "getCategory", "", router).then(
            (res) => {
                props.loader(false);
                console.log("res================>", res);
                res.data.push({
                    name: 'All',
                    slug: 'all'
                })
                SetCategoryList(res.data);

                // if (cat !== 'all') {
                //     const d = res.data.find((f) => f.slug === cat)
                //     setSelectedCategories(d)
                //     setSelectedSortBy(d)
                // } else {
                //     setSelectedCategories({
                //         name: 'All',
                //         slug: 'all'
                //     })
                //     // getproductByCategory()
                // }

            },
            (err) => {
                props.loader(false);
                console.log(err);
                props.toaster({ type: "error", message: err?.message });
            }
        );
    };

    const getproductByCategory = async (cat, p) => {
        props.loader(true);
        let parmas = {}
        let url = `getProductBycategoryId`
        parmas.page = p
        parmas.limit = limit
        if (cat) {
            parmas.category = cat
        }
        // if (router.query.is_top) {
        //     parmas.is_top = true
        // }
        // if (router.query.is_new) {
        //     parmas.is_new = true
        // }
        // console.log(selectedColor)
        if (selectedSortBy) {
            parmas.sort_by = selectedSortBy
        }
        // if (selectedColor) {
        //     parmas['colors[]'] = selectedColor
        // }
        // if (brand) {
        //     parmas.brand = brand
        // }
        // if (gender) {
        //     parmas.gender = gender
        // }
        Api("get", url, "", router, parmas).then(
            (res) => {
                props.loader(false);
                console.log("res================>", res);
                // SetProductList(res.data)
                if (p === 1) {
                    SetProductList(res.data)
                } else {
                    SetProductList([...productList, ...res.data])
                }

                if (res.data.length < limit) {
                    setHasMore(false)
                    setPage(1)
                } else {
                    setHasMore(true)
                    setPage(p + 1)
                }
                // setShowCategory(false);
            },
            (err) => {
                props.loader(false);
                console.log(err);
                props.toaster({ type: "error", message: err?.message });
            }
        );
    };

    return (
        <div className="bg-white w-full">
            <section className="bg-white w-full  relative flex flex-col justify-center items-center">
                <div className="md:px-10 mx-auto w-full   px-5 md:pt-10 pt-5 md:pb-10 pb-5">
                    <div className='grid md:grid-cols-4 grid-cols-1 w-full md:gap-5'>

                        <div className='bg-custom-lightGrayColors w-full px-5 py-5'>
                            {/* <p className='text-custom-darkBlack font-semibold text-lg'>Prices</p>
                            <div className='flex justify-between items-center pt-5'>
                                <p className='text-custom-newDarkGray text-base font-normal'>Range</p>
                                <p className='text-custom-darkBlack text-base font-medium'>$120 - $300</p>
                            </div> */}

                            {/* <div className='pt-5'>
                                <p className='text-custom-darkBlack font-semibold text-lg md:pb-5 pb-1'>Filters</p>
                                <FormGroup>
                                    <FormControlLabel control={<Checkbox />} label="Women" />
                                    <FormControlLabel control={<Checkbox />} label="Ladies" />
                                    <FormControlLabel control={<Checkbox />} label="Girls" />
                                    <FormControlLabel control={<Checkbox />} label="Babies" />
                                </FormGroup>
                            </div> */}

                            <div className='border-b border-custom-newLightGra'>
                                <div className='flex justify-between items-center w-full  pb-5'>
                                    <p className='text-custom-darkBlack font-semibold text-lg'>{t("Sort By")}</p>
                                    {!openData && <FaCircleChevronDown className='text-lg text-custom-newDarkGray' onClick={() => { setOpenData(true); }} />}
                                    {openData && < FaCircleChevronUp className='text-lg text-custom-newDarkGray' onClick={() => setOpenData(false)} />}
                                </div>
                                {openData && <FormControl className=''>
                                    <FormGroup className='flex flex-col' >
                                        {sortByData.map((item, i) => (<FormControlLabel className='text-black' key={i}
                                            control={
                                                <Checkbox onChange={() => {
                                                    if (selectedSortBy === item?.value) {
                                                        SetProductList([])
                                                        setSelectedSortBy('')
                                                        // getproductByCategory()
                                                    } else {
                                                        SetProductList([])
                                                        setSelectedSortBy(item?.value)
                                                        // getproductByCategory(item?._id)
                                                    }

                                                }}
                                                    checked={item?.value === selectedSortBy}
                                                />}
                                            label={item?.name} />))}
                                    </FormGroup>
                                </FormControl>}
                            </div>

                            <div className='pt-5'>
                                <div className='flex justify-between items-center w-full  pb-5'>
                                    <p className='text-custom-darkBlack font-semibold text-lg'>{t("Categories")}</p>
                                    {!openCategory && <FaCircleChevronDown className='text-lg text-custom-newDarkGray' onClick={() => { setOpenCategory(true); }} />}
                                    {openCategory && < FaCircleChevronUp className='text-lg text-custom-newDarkGray' onClick={() => setOpenCategory(false)} />}
                                </div>

                                {openCategory && <FormGroup>
                                    {categoryList.map((item, i) => (<FormControlLabel className='text-black' key={i} control={<Checkbox
                                        onChange={() => {
                                            SetProductList([])
                                            router.replace(`/categories/${item.slug}`)
                                            // if (selectedCategories === item) {
                                            //     setSelectedCategories('')
                                            //     getproductByCategory()
                                            // } else {
                                            //     setSelectedCategories(item)
                                            //     getproductByCategory(item?._id)
                                            // }
                                            setSelectedCategories(item?.slug)
                                        }}
                                        checked={item.slug === selectedCategories}
                                    />} label={item?.name} />))}
                                    {/* <FormControlLabel control={<Checkbox />} label="Tops" />
                                    <FormControlLabel control={<Checkbox />} label="Lingerie & Lounge Wear" />
                                    <FormControlLabel control={<Checkbox />} label="Blouse" />
                                    <FormControlLabel control={<Checkbox />} label="Vintage" /> */}
                                </FormGroup>}
                                {/* <p className='text-custom-darkRed text-base font-medium md:pt-5 pt-2 pl-5'>+ 4 more</p> */}
                            </div>
                            {/* <div className='pt-5'>
                                <p className='text-custom-darkBlack font-semibold text-lg md:pb-5 pb-1'>Size</p>
                                <FormGroup>
                                    <FormControlLabel control={<Checkbox />} label="Medium" />
                                    <FormControlLabel control={<Checkbox />} label="Large" />
                                    <FormControlLabel control={<Checkbox />} label="Plus Size" />
                                    <FormControlLabel control={<Checkbox />} label="Sexy Plus Size" />
                                </FormGroup>
                            </div> */}
                        </div>

                        <div className='col-span-3 md:mt-0 mt-5'>
                            <InfiniteScroll
                                dataLength={productList.length}
                                next={() => { getproductByCategory(router?.query?.cat_id, page) }}
                                hasMore={hasMore}
                            // loader={<h4>Loading...</h4>}
                            >
                                <div className="grid md:grid-cols-3 grid-cols-1 gap-5">
                                    {productList.map((item, i) => (
                                        <div key={i} className='w-full'>
                                            <ProductCard item={item} i={i} url={`/product-detail/${item?.slug}?from=categories`} />
                                        </div>))}
                                </div>
                            </InfiniteScroll>
                        </div>
                    </div>

                    {/* <div className='pt-5 flex justify-end items-end'>
                        <Stack spacing={2}>
                            <Pagination count={10} shape="rounded" size="small" />
                        </Stack>
                    </div> */}
                </div>
            </section>

        </div>
    )
}

export default Categories
