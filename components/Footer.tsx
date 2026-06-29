export default function Footer(){

return(

<footer className="px-10 py-12 border-t">


<div className="
grid
md:grid-cols-4
gap-10
">


<div>

<h2 className="font-bold text-lg">

Insiders

</h2>

<p className="text-gray-400 text-sm">

Copyright ©2025.
All rights reserved.

</p>

</div>



<div>

<h3 className="font-bold">
Quick Link
</h3>

<p className="mb-2">Trending</p>
<p className="mb-2">Categories</p>
<a>
    Advertise

<span className="bg-green-primary text-white text-[10px] px-2 roundedml-1">
● 5% off
</span>

</a>

</div>



<div>

<h3 className="font-bold">

Company

</h3>

<p className="mb-2">About</p>
<p className="mb-2">Contact Us</p>
<p className="mb-2">Partners</p>

</div>



<div>

<h3 className="font-bold">
Subscribe
</h3>

<input
className="border p-2 rounded w-full"
placeholder="Email"
/>


<button className="
bg-green-primary
text-white
w-full
mt-2
py-2
rounded
">

Subscribe

</button>


</div>


</div>


</footer>

)

}