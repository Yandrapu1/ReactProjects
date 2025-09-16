import Card from "./Card";

function Services() {

  const superbikes = [
  {
    productId: 1,
    productName: "Kawasaki Ninja H2R",
    productPrice: "79,90,000",
    imgurl: "https://imgd.aeplcdn.com/476x268/n/cw/ec/95229/ninja-h2r-right-side-view-2.png?isig=0"
  },
  {
    productId: 2,
    productName: "Ducati Panigale V4",
    productPrice: "27,41,000",
    imgurl: "https://cdn.bikedekho.com/processedimages/ducati/2025-panigale-v4/source/2025-panigale-v467c92a5209abb.jpg"
  },
  {
    productId: 3,
    productName: "BMW S1000RR",
    productPrice: "24,45,000",
    imgurl: "https://imgd.aeplcdn.com/1280x720/n/cw/ec/195905/s1000rr-2025-left-front-three-quarter.jpeg?isig=0"
  },
  {
    productId: 4,
    productName: "Yamaha YZF R1",
    productPrice: "20,39,000",
    imgurl: "https://i.pinimg.com/736x/ff/d7/de/ffd7decb5dc09c0ea14ad99e3b20b7bc.jpg"
  },
  {
    productId: 5,
    productName: "Suzuki Hayabusa",
    productPrice: "16,90,000",
    imgurl: "https://imgd.aeplcdn.com/1280x720/n/cw/ec/200895/hayabusa-right-front-three-quarter.png?isig=0"
  },
  {
    productId: 6,
    productName: "Honda CBR1000RR-R Fireblade",
    productPrice: "23,11,000",
    imgurl: "https://bxrepsol.s3.eu-west-1.amazonaws.com/static/2022/08/29092112/HONDA_CBR1000RR-R_SP-perfil.jpg"
  },
  {
    productId: 7,
    productName: "KTM RC 390",
    productPrice: "3,16,000",
    imgurl: "https://i.pinimg.com/1200x/05/b2/6c/05b26c1dfa856669c049117886a68c9e.jpg"
  },
  {
    productId: 8,
    productName: "Ducati Streetfighter V4",
    productPrice: "24,62,000",
    imgurl: "https://www.roadracingworld.com/wp-content/uploads/2021/11/MY22_Ducati_PanigaleV4S-_30__UC353984_High_1637865823.jpg"
  },
  {
    productId: 9,
    productName: "Aprilia RSV4",
    productPrice: "23,69,000",
    imgurl: "https://wlassets.aprilia.com/wlassets/aprilia/master/Range/RSV4/family_page/2025/wall-image/Aprilia_RSV4_wall-image_1920x1440_2/original/Aprilia_RSV4_wall-image_1920x1440_2.jpg?1743413089290"
  },
  {
    productId: 10,
    productName: "Triumph Speed Triple 1200 RS",
    productPrice: "17,95,000",
    imgurl: "https://www.team-bhp.com/sites/default/files/styles/check_high_res/public/Screenshot%202025-07-08%20124248.jpg"
  }
];


  return (
   <>
     
     <div className="row">
        {
            superbikes.map((s)=>(
                <div className="col-md-4" key={s.productId}>
                      <Card product={s}/>        
                </div>

            ))
        }
    </div>
   </>
  );
}

export default  Services;   // <-- important
