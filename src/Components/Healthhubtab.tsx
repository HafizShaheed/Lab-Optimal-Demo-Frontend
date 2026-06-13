import React, { useEffect, useState, SetStateAction, Dispatch } from "react";
import { Link, useLocation } from "react-router-dom";
import axios from 'axios'

interface HealthhubtabProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  setBlogsToDisplay: React.Dispatch<SetStateAction<object[]>>;
}

const Healthhubtab: React.FC<HealthhubtabProps> = ({ currentPage, setCurrentPage, setBlogsToDisplay }) => {

  // const [allCategories, setAllCategories] = useState([]);
  const [allCategories, setAllCategories] = useState<any[]>([])
  // console.log("allCategories>>", allCategories)



  const fetchCategoryBlogs = async (category: string) => {
    console.log("fetchCategoryBlogs>>>", category)
    try {
      const res = await axios.get(`${process.env.REACT_APP_BASE_URL}/blogs/get-by-category/${category}`);
      console.log("fetchCategoryBlogs res>>>", res);
      if (res?.status === 200) {
        const newArr: { key: string }[] = res?.data?.data.flatMap((obj: any) => Array.from({ length: 5 }, () => ({ ...obj })));

        setBlogsToDisplay(newArr)
      }
    } catch (error) {
      console.error("fetchCategoryBlogs ERROR", error);
    }
  }

  useEffect(() => {
    (async () => {
      try {
        const res = await axios.get(`${process.env.REACT_APP_BASE_URL}/blogs/get-categories`);
        // console.log("res>>>", res);
        if (res?.status === 200) {
          setAllCategories(res?.data?.data)
        }
      } catch (error) {
        console.error("ERROR", error);
      }
    })();

  }, []);

  return (
    <div>

      <ul className="tab-health">

        {
          (Array.isArray(allCategories) && allCategories.length > 0)
            ? allCategories.slice(0, 5).map((item) => {
              return <li
                key={item.id}
                className={currentPage === item.name ? "active" : ""}
                aria-current="page"
              >
                <Link to="" onClick={() => {
                  setCurrentPage(item.name)
                  fetchCategoryBlogs(item.name)
                }}>{item?.name}</Link>
              </li>
            })
            : ""
        }



        {/* <li
          className={currentPage === "Nutrition" ? "active" : ""}
          aria-current="page"
        >
          <Link to="" onClick={() => { setCurrentPage("Nutrition") }}>Nutrition</Link>
        </li> */}




      </ul>
    </div>
  )
}

export default Healthhubtab

