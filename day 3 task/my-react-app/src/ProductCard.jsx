function ProductCard({ name, age, image }) {
    return (
        <>
            <div className="hi">
                <h1>{name}</h1>

                <h3>Age: {age}</h3>

                <img src={image} alt={name} width="350" />
            </div>
        </>
    );
}

export default ProductCard;