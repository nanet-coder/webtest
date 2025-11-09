

import { Box } from "@mui/material";

import BoxItem from "../components/BoxItem";
import Carousel from "../components/Carousel";
import ManClothes from "../components/ManClothes";
import WomenClothes from "../components/WomenClothes";
import TeamSection from "../components/TeamSection"


const Products = [
  {
    id: 1,
    name: "Product",
    img: "https://molecule.gr/9462-big_default_2x/shirt-join-clothes-mao-collar-cotton-gauze-long-sleeves-regular-fit-grass-green.jpg",
  },
  {
    id: 2,
    name: "Product",
    img: "https://molecule.gr/9462-big_default_2x/shirt-join-clothes-mao-collar-cotton-gauze-long-sleeves-regular-fit-grass-green.jpg",
  },
  {
    id: 3,
    name: "Product",
    img: "https://m.media-amazon.com/images/I/51jWb13mXuL._UF350,350_QL80_.jpg",
  },
  {
    id: 4,
    name: "Product",
    img: "https://m.media-amazon.com/images/I/51CCfDwLnWL.jpg",
  },
  {
    id: 5,
    name: "Product",
    img: "https://m.media-amazon.com/images/I/61nbWHQDXbL._UF894,1000_QL80_.jpg",
  },
{
    id: 6,
    name: "Product",
    img: "https://molecule.gr/9462-big_default_2x/shirt-join-clothes-mao-collar-cotton-gauze-long-sleeves-regular-fit-grass-green.jpg",
  },
  {
    id: 7,
    name: "Product",
    img: "https://molecule.gr/9462-big_default_2x/shirt-join-clothes-mao-collar-cotton-gauze-long-sleeves-regular-fit-grass-green.jpg",
  },
  {
    id: 8,
    name: "Product",
    img: "https://m.media-amazon.com/images/I/51jWb13mXuL._UF350,350_QL80_.jpg",
  },
  {
    id: 9,
    name: "Product",
    img: "https://m.media-amazon.com/images/I/51CCfDwLnWL.jpg",
  },
  {
    id: 10,
    name: "Product",
    img: "https://m.media-amazon.com/images/I/61nbWHQDXbL._UF894,1000_QL80_.jpg",
  },


];

const Womens = [
  {
    id: 1,
    name: "Product",
    img: "https://molecule.gr/9462-big_default_2x/shirt-join-clothes-mao-collar-cotton-gauze-long-sleeves-regular-fit-grass-green.jpg",
  },
  {
    id: 2,
    name: "Product",
    img: "https://molecule.gr/9462-big_default_2x/shirt-join-clothes-mao-collar-cotton-gauze-long-sleeves-regular-fit-grass-green.jpg",
  },
  {
    id: 3,
    name: "Product",
    img: "https://m.media-amazon.com/images/I/51jWb13mXuL._UF350,350_QL80_.jpg",
  },
  {
    id: 4,
    name: "Product",
    img: "https://m.media-amazon.com/images/I/51CCfDwLnWL.jpg",
  },
  {
    id: 5,
    name: "Product",
    img: "https://m.media-amazon.com/images/I/61nbWHQDXbL._UF894,1000_QL80_.jpg",
  },
{
    id: 6,
    name: "Product",
    img: "https://molecule.gr/9462-big_default_2x/shirt-join-clothes-mao-collar-cotton-gauze-long-sleeves-regular-fit-grass-green.jpg",
  },
  {
    id: 7,
    name: "Product",
    img: "https://molecule.gr/9462-big_default_2x/shirt-join-clothes-mao-collar-cotton-gauze-long-sleeves-regular-fit-grass-green.jpg",
  },
  {
    id: 8,
    name: "Product",
    img: "https://m.media-amazon.com/images/I/51jWb13mXuL._UF350,350_QL80_.jpg",
  },
  {
    id: 9,
    name: "Product",
    img: "https://m.media-amazon.com/images/I/51CCfDwLnWL.jpg",
  },
  {
    id: 10,
    name: "Product",
    img: "https://m.media-amazon.com/images/I/61nbWHQDXbL._UF894,1000_QL80_.jpg",
  },


];

const Mans = [
  {
    id: 1,
    name: "Product",
    img: "https://molecule.gr/9462-big_default_2x/shirt-join-clothes-mao-collar-cotton-gauze-long-sleeves-regular-fit-grass-green.jpg",
  },
  {
    id: 2,
    name: "Product",
    img: "https://molecule.gr/9462-big_default_2x/shirt-join-clothes-mao-collar-cotton-gauze-long-sleeves-regular-fit-grass-green.jpg",
  },
  {
    id: 3,
    name: "Product",
    img: "https://m.media-amazon.com/images/I/51jWb13mXuL._UF350,350_QL80_.jpg",
  },
  {
    id: 4,
    name: "Product",
    img: "https://m.media-amazon.com/images/I/51CCfDwLnWL.jpg",
  },
  {
    id: 5,
    name: "Product",
    img: "https://m.media-amazon.com/images/I/61nbWHQDXbL._UF894,1000_QL80_.jpg",
  },
{
    id: 6,
    name: "Product",
    img: "https://molecule.gr/9462-big_default_2x/shirt-join-clothes-mao-collar-cotton-gauze-long-sleeves-regular-fit-grass-green.jpg",
  },
  {
    id: 7,
    name: "Product",
    img: "https://molecule.gr/9462-big_default_2x/shirt-join-clothes-mao-collar-cotton-gauze-long-sleeves-regular-fit-grass-green.jpg",
  },
  {
    id: 8,
    name: "Product",
    img: "https://m.media-amazon.com/images/I/51jWb13mXuL._UF350,350_QL80_.jpg",
  },
  {
    id: 9,
    name: "Product",
    img: "https://m.media-amazon.com/images/I/51CCfDwLnWL.jpg",
  },
  {
    id: 10,
    name: "Product",
    img: "https://i5.walmartimages.com/asr/10384ffc-cb84-4930-bd15-5f0858ef894d.a1f02e1f5d22674efeba3ff08b93e98b.jpeg?odnHeight=768&odnWidth=768&odnBg=FFFFFF",
  },


];
const products = Products.map((product, i) => ({
  id: i + 1,
  title: `${product.name} ${i + 1}`,
  price: (10 + i).toFixed(2),
  rate: Math.floor(Math.random() * 5) + 1,
  image: product.img,
}));

console.log(products);

const Women = Womens.map((Women, i) => ({
  id: i + 1,
  title: `${Women.name} ${i + 1}`,
  price: (10 + i).toFixed(2),
  rate: Math.floor(Math.random() * 5) + 1,
  image: Women.img,
}));
const Man = Mans.map((Man, i) => ({
     id: i + 1,
  title: `${Man.name} ${i + 1}`,
  price: (10 + i).toFixed(2),
  rate: Math.floor(Math.random() * 5) + 1,
  image: Man.img,
}));
function Home() {
    const handleOrder = (product) => {
        alert(`Added ${product.title} to order!`);
    };
    return (
        <div>
         


            <h1 style={{ marginTop: 30, padding: 10 }}>Popular Products</h1>
            <Box
                sx={{
                    display: "flex",
                    overflowX: "auto",
                    gap: 2,
                    p: 2,
                    "&::-webkit-scrollbar": { height: 8 },
                    "&::-webkit-scrollbar-thumb": { backgroundColor: "#1976d2", borderRadius: 4 },
                }}
            >
                {products.map((product) => (
                    <BoxItem
                        key={product.id}
                        image={product.image}
                        title={product.title}
                        price={product.price}
                        rate={product.rate}
                        onOrder={() => handleOrder(product)}
                    />
                ))}
            </Box>

            <h1 style={{ marginTop: 30, padding: 10 }}>Popular Womens</h1>
            <Box
                sx={{
                    display: "flex",
                    overflowX: "auto",
                    gap: 2,
                    p: 2,
                    "&::-webkit-scrollbar": { height: 8 },
                    "&::-webkit-scrollbar-thumb": { backgroundColor: "#1976d2", borderRadius: 4 },
                }}
            >
                {Women.map((product) => (
                    <WomenClothes
                        key={product.id}
                        image={product.image}
                        title={product.title}
                        price={product.price}
                        rate={product.rate}
                        onOrder={() => handleOrder(product)}
                    />
                ))}
            </Box>
            <h1 style={{ marginTop: 30, padding: 10 }}>Popular Mans</h1>
            <Box
                sx={{
                    display: "flex",
                    overflowX: "auto",
                    gap: 2,
                    p: 2,
                    "&::-webkit-scrollbar": { height: 8 },
                    "&::-webkit-scrollbar-thumb": { backgroundColor: "#1976d2", borderRadius: 4 },
                }}
            >
                {Man.map((product) => (
                    <ManClothes
                        key={product.id}
                        image={product.image}
                        title={product.title}
                        price={product.price}
                        rate={product.rate}
                        onOrder={() => handleOrder(product)}
                    />
                ))}
            </Box>

            <div>
                <h1 style={{marginTop:30,padding:20}}>Welcome to Our Website</h1>
                <TeamSection />
            </div>
        </div>
    )
}

export default Home
