

function About() {
    return (
        <info id="About" className="flex px-5  bg-gray-900  ">

            <div className="w-1/2 flex-col">
                <img className=" w-lg  drop-shadow-2xl " src="src/assets/about-removebg-preview.png" alt="sample" />

            </div>
            <div className="w-1/2 flex justify-center">
            <div className="flex flex-col justify-center">                 
                <h1 className="text-white text-4xl border-b-4 mb-5  font-bold  border-[rgb(151, 151, 218))] w-[170px] border-b-blue-800" >About Me</h1>
                 <p className=" text-sky-500 text-3xl py-10 m1-30px ">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Omnis nostrum dolore,eius facere adipisci quae officia hic in modi? Excepturi harum vel commodi nisi nostrum repudiandae maiores aliquid veniam. Officiis.</p>

            </div>

            </div>
           
        </info>
    )

}


export default About