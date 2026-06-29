import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrendingNews from "@/components/TrendingNews";
import NewsGrid from "@/components/NewsGrid";
import Sidebar from "@/components/Sidebar";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";


export default function Home(){

return(
<>

<Navbar/>

<Hero/>


<div className="border-t"/>


<main className="
grid
grid-cols-1
lg:grid-cols-[1fr_280px]
gap-8
px-10
py-10
">


<section>

<TrendingNews/>

<NewsGrid/>

</section>


<Sidebar/>


</main>


<CTA/>

<Footer/>

</>

)

}