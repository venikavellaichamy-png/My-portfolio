

function Header() {
  return (

    <>

      <div class=" bg-white/30">
        <div className='flex item-center justify-around'>
          <div className='flex'>
            <button className='bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-bold'>V</button>

            <h1 className="text-4xl font-bold text-blue-500">
              VENIKA
            </h1>
          </div>
          <div className="scroll-behavior: smooth">
          
              <ul className="flex gap-8 text-2xl ">
                <li className='hover:text-blue-600 cursor-pointer'><a href="#Home"> Home</a></li>
                <li className='hover:text-blue-600 cursor-pointer'><a href="#About">About</a></li>
                <li className='hover:text-blue-600 cursor-pointer'><a href="#Project">Project</a></li>
                <li className='hover:text-blue-600 cursor-pointer'><a href="#Resume">Resume</a></li>
                <li className='hover:text-blue-600 cursor-pointer'><a href="#Contact">Contact</a></li>
                
              </ul>
           
          </div>
        </div>


      </div>

    </>
  )
}

export default Header