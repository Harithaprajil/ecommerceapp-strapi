import Productcard from "./ProductCard";
import styles from "../../styles/ProductList.module.css";
import commonStyles from "../../styles/common.module.css";


import { useEffect, useState } from "react";


const Products = () => {

  const[searchText ,setSearchText] = useState('');
  const onSearchChange= ($e)=>{
    setSearchText($e.target.value);
  }
  const [ProductList,setProductlist] = useState([]);
  
  function loadProductsBySearchText() {
    fetch('http://localhost:1337/api/products?populate=*').then((response)=>{
      response.json().then ((data)=>{ setProductlist(data.data);

      })
    })
  }
  useEffect(()=>{
    loadProductsBySearchText();
  },[searchText]);
  
  const filteredproducts= ProductList.filter((p)=>{
    return p.categories.toLowerCase().includes(searchText);
  })
  
   

  return (
    <>
      <div className={commonStyles.headeinnerBody}> 
      search:<input type="text" id="productSearch" onChange={onSearchChange}/><button>search</button>
    </div>
      <div className={styles.container}>

        {
        filteredproducts.map((p) => {
         return <Productcard product ={p}/>
        }) 
        }
      </div>

    
      <div id='test'></div>
    </>
  );
};

export default Products;
