import { AiOutlineTwitter,AiOutlineFacebook ,AiOutlineLinkedin } from "react-icons/ai";

function Hero() {
    return (
        <section id=" Home " className="flex px-5 py-35  justify-center  bg-gray-100">
            <div className="w-1/2 flex flex-col ">
                <h1 className=" text-gray-900 text-6xl  ">Hi,<br />I'm <span className="text-sky-500">VENIKA</span>
                    <p className="text-2xl " >lm a Full-stack developer</p>
                </h1>
                <div className="flex  py-5  px-3">
                    <a href="#" className="pr-2 hover:text-blue-500"><AiOutlineTwitter size={30} /></a>
                    <a href="#" className="pr-2 hover:text-blue-500"><AiOutlineFacebook size={30} /></a>
                    <a href="#" className=" hover:text-blue-500"><AiOutlineLinkedin size={30} /></a>
                </div>
            </div>
            <img className="w-1/3  size-100 animate-wiggle drop-shadow-2xl" src="src/assets/pro-removebg-preview.png" alt="sample" />





        </section>





    )




}

export default Hero