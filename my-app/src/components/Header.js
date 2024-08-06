import styles from "./Header.module.css"
function Header() {
    const classnamefortitle = [styles.header,styles.header1].join(' ')
    return(
        <div className={classnamefortitle}>
            <h1 style={{padding:"90px"}}>Header</h1>
        </div>

    );
}
export default Header