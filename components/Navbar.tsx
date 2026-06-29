export default function Navbar(){

return(

<nav className="
flex items-center justify-between
px-10 py-4
border-b
sticky top-0
bg-white z-50
">


<div className="font-bold text-lg flex gap-2">

<span className="text-green-primary">
☰
</span>

Insiders

</div>


<div className="hidden md:flex gap-8 text-sm">

<a>Trending</a>

<a>Categories</a>

<a>
Advertise

<span className="
bg-green-primary
text-white
text-[10px]
px-2
rounded
ml-1
">
● 5% off
</span>

</a>

</div>



<div className="flex gap-3">

<button>
Login
</button>


<button className="
bg-green-primary
text-white
px-5
py-2
rounded
">

Sign up

</button>


</div>


</nav>


)

}