export default function Hero(){


return(

<section className="
grid
lg:grid-cols-3
items-center
gap-5
px-10
py-10
">


<div className="grid grid-cols-2 gap-2">


<div className="
h-36
bg-gray-400
rounded
"/>

<div className="
bg-gray-300
rounded
"/>


<div className="
bg-gray-500
rounded
"/>


</div>



<div className="text-center">


<h1 className="
text-4xl
font-extrabold
">

780+ News
<br/>
cast globally

</h1>


<p className="text-gray-500 text-sm my-4">

Discover a World of News from Every Corner of the Globe

</p>



<div className="flex justify-center gap-2">

<input
placeholder="Enter your email"
className="
border
rounded
px-4
py-2
"
/>


<button className="
bg-green-primary
text-white
px-5
rounded
">

Get started

</button>


</div>


</div>




<div className="grid grid-cols-2 gap-2">

<div className="bg-blue-200 rounded h-32"/>

<div className="bg-green-200 rounded h-36"/>

<div className="bg-purple-200 rounded"/>


</div>


</section>

)

}