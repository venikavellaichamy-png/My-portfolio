

function Project() {
    return (
        <section id="Project" className=" flex flex-col py-25 px-5 justify-center  bg-gray-100 ">

            <div className="w-1/2 ">
                <div className="flex justify-center pl-[100%] ">
                    <h1 className="text-blue-900 text-4xl border-b-4 mb-5 w-[160px] font-bold  border-[rgb(151, 151, 218))]  " >Project</h1>
                </div>
            </div>
            <div className="w-full py-10 ">
                <div className="flex px-10 gap-15 justify-center ">
                    <div className="relative ">
                        <img className="h-[200px] shadow-xl/60 rounded-md " src="src/assets/food.jpg" alt="image" />
                        <div className="absolute left-0 bottom-0 right-0 top-0 bg-primary opacity-0 duration-500 hover:opacity-100 rounded  text-white">
                            <p className="text-center py-10">Food Ecommerce website like swiggy, built with react</p>
                        </div>
                    </div>
                    <div className="relative ">
                        <img className="h-[200px] shadow-xl/60 rounded-md " src="src/assets/ecom.jpg" alt="image" />
                        <div className="absolute left-0 bottom-0 right-0 top-0 bg-primary opacity-0 duration-500 hover:opacity-100 rounded  text-white">
                            <p className="text-center py-10"> Ecommerce website bulid with React&js </p>
                        </div>
                    </div>
                    <div className="relative ">
                        <img className="h-[200px] shadow-xl/60 rounded-md" src="src/assets/blog.jpeg" alt="image" />
                        <div className="absolute left-0 bottom-0 right-0 top-0 bg-primary opacity-0 duration-500 hover:opacity-100 rounded text-white">
                            <p className="text-center py-10">Bacic Blog website bulit with Js</p>
                        </div>
                    </div>



                </div>
            </div>


        </section>
    )
}

export default Project