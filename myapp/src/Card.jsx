function Card(props){
    const cardStyle = {
    width: "300px",
    margin: "10px",
    borderRadius: "10px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)"
  };

  const imgStyle = {
    width: "100%",
    height: "200px",
    objectFit: "cover",
    borderTopLeftRadius: "10px",
    borderTopRightRadius: "10px"
  };
    return(
        <>
        <div className="card" style={cardStyle}>
            <div className="card-header">
                <img src={props.product.imgurl}  style={imgStyle} className="card-img-top" alt=" " />
             </div>
             <div className="card-body">
                <h1 className="card-title">{props.product.productName}</h1>
                <h2>price:{props.product.productPrice}</h2>
             </div>
             <div className="card-footer">
                <button className="btn btn-success">Buy Now</button>
             </div>

        </div>
        </>
    );

}
export default Card;