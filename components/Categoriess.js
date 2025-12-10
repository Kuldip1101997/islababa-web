import { Api } from '@/services/service';
import React, { useEffect, useState } from 'react'
import { MdNavigateNext } from "react-icons/md";
import { useRouter } from "next/router";

function Categoriess(props) {
  const router = useRouter();
  const [categoryData, setCategoryData] = useState([]);

  useEffect(() => {
    getCategory()
  }, [])

  const getCategory = async () => {
    // props.loader(true);
    Api("get", "getCategory", "", router).then(
      (res) => {
        // props.loader(false);
        console.log("res================>", res);
        setCategoryData(res.data);
      },
      (err) => {
        // props.loader(false);
        console.log(err);
        props.toaster({ type: "error", message: err?.message });
      }
    );
  };

  return (
    <div className='w-full'>
      <div>
        {/* <p className="text-black text-lg	font-medium border-b border-custom-darkGray pb-5">My markets</p> */}

        {categoryData.map((item, i) => (<div key={i} className="flex justify-between items-center pt-5 cursor-pointer" onClick={() => { router.push(`/categories/${item.slug}`); props.setShowCategory(false) }}>
          <div className="flex justify-start items-center">
            <div className="bg-custom-lightGray w-[34px] h-[34px] rounded-full flex justify-center items-center">
              <img className="w-[25px] h-[25px] rounded-full" src={item?.image} />
            </div>
            <p className="text-black text-xs font-normal pl-3">{item?.name}</p>
          </div>
          <MdNavigateNext className="text-[#00000060] w-7 h-7" />
        </div>))}

      </div>
    </div>
  )
}

export default Categoriess
