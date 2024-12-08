
import styles from "../../styles/Productcard.module.css";
import { Link } from "react-router-dom";

function Productcard(props) {
 var prod =props.product;

  return (
    <div className={styles.content}>
      <Link to={"/productdetail/"+prod.documentId} className="nav-link">
      <div className={styles.box}>
        <div>
          <img src={"http://localhost:1337"+prod.images.formats.thumbnail.url} height="250px" width="150px" alt="product" />
        </div>
        <div>
          <b>{prod.title}</b>
        </div>
        <div>{prod.category}</div>


        <div style={{ fontSize: "22px" }}>{prod.price}</div>
        <div style={{color:"brown"}}>{prod.rate}</div>
        
      </div>
      </Link>
    </div>
  );
}

export default Productcard;
