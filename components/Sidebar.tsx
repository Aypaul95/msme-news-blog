export default function Sidebar(){


return(

<aside>


<h2 className="font-bold text-sm mb-5">

Happening Now

</h2>


<div className="
border
rounded-lg
overflow-hidden
">


<div className="
h-36
bg-blue-300
"/>


<div className="p-4">

<p className="text-green-primary text-xs">

Politics

</p>


<h3 className="font-bold">

Elon Musk at White House

</h3>


</div>


</div>



<h2 className="font-bold text-sm mt-8">

Latest News

</h2>


{
[1,2,3,4].map(i=>(

<div
key={i}
className="
flex gap-3
py-4
border-b
"
>


<div className="
w-16
h-12
bg-gray-300
rounded
"/>


<div>

<p className="text-xs text-green-primary">

Politics

</p>

<p className="text-sm font-semibold">

Elon Musk at White House

</p>


</div>


</div>


))

}



<div className="
bg-black
text-white
rounded-xl
p-8
mt-6
text-center
">


<h2 className="text-2xl font-bold">

We're the bank of
<span className="text-green-300">
 the free
</span>

</h2>


</div>



</aside>

)

}