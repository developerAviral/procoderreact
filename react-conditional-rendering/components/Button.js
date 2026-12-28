const Button = ({imageUrl, clickHandler, children}) => {
    console.log(children)
    return(
        <button 
        className="button"
        onClick={clickHandler} title={children}>
            {children}   {/* child props */}
            <img src={imageUrl} alt={children} />
        </button>
    )
}

export default Button