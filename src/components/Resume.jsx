

function Resume() {
    return (
        <info id="Resume" className="flex  px-5 bg-gray-900">

            <div className="py-5  flex justify-center">
                <img className='w -1/2 w -lg pl-20 drop-shadow-2xl' src="src/assets/coding-removebg-preview.png" alt="sample" />

            </div>
            <div className="w-1/2 flex justify-end pr-20">
            <div className="flex flex-col justify-center">                 
                <h1 className="text-white text-4xl border-b-4 mb-5 w-[130px] font-bold  border-[rgb(151, 151, 218))] border-b-blue-900 hover:text-0" >Resume</h1>
                 <p className=" text-sky-500 text-4xl py-5 m1-30px hover:text-0">My Resume </p> 
                <a className=" btn px-2 py-2 font-bold  hover:border-2 border-sky-200 rounded text-center text-white " href="#" download="veni resume.pdf">Download</a> 
            </div>

            </div>
           
        </info>
    )

}


export default Resume;