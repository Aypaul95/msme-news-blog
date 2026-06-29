const news=[
1,2,3,4,5,6,7,8,9,
]


export default function NewsGrid(){


return(

<section className="mt-10">


<div className="flex justify-between mb-5">

<h2 className="font-bold uppercase text-sm">
Find News
</h2>


<span className="text-green-primary text-sm">
See All →
</span>


</div>



<div className="
grid
md:grid-cols-3
gap-4
">


{
news.map(item=>(

<div
key={item}
className="
border
rounded-lg
overflow-hidden
"
>


<div className="
h-24
bg-gray-300
"/>


<div className="p-3">


<p className="
text-green-primary
text-xs
font-bold
">

Politics

</p>


<h3 className="font-semibold text-sm">

Elon Musk at White House

</h3>


<p className="text-xs text-gray-400">

Apr 25,2025

</p>


</div>


</div>


))

}


</div>



</section>


)


}