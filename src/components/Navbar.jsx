import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

import {
  FiMenu,
  FiX,
  FiPhone,
  FiArrowRight,
  FiHome,
  FiUser,
  FiTool,
  FiFileText,
} from "react-icons/fi";

import logo from "../assets/images/logo.webp";


function Navbar() {

  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  const navigate = useNavigate();
  const location = useLocation();



  const navLinks = [

    {
      name:"Home",
      id:"home",
      icon:<FiHome/>
    },

    {
      name:"About",
      id:"about",
      icon:<FiUser/>
    },

    {
      name:"Services",
      id:"services",
      icon:<FiTool/>
    },

    {
      name:"Blog",
      id:"blog",
      icon:<FiFileText/>
    },

    {
      name:"Contact",
      id:"contact",
      icon:<FiPhone/>
    }

  ];





  useEffect(()=>{

    if(location.pathname !== "/"){
      return;
    }


    const sections =
    document.querySelectorAll("section[id]");


    const observer =
    new IntersectionObserver(

      (entries)=>{

        entries.forEach((entry)=>{

          if(entry.isIntersecting){

            setActive(entry.target.id);

          }

        });

      },

      {
        threshold:0.5
      }

    );



    sections.forEach(section=>{
      observer.observe(section);
    });



    return ()=>{

      sections.forEach(section=>{
        observer.unobserve(section);
      });

    };


  },[location]);






  const scrollToSection = (id)=>{

    setOpen(false);


    // Privacy / Terms page la iruntha home ku pogum
    if(location.pathname !== "/"){

      navigate("/");


      setTimeout(()=>{

        document
        .getElementById(id)
        ?.scrollIntoView({
          behavior:"smooth"
        });

      },300);


      return;

    }



    document
    .getElementById(id)
    ?.scrollIntoView({
      behavior:"smooth"
    });

  };






  return (

<header className="fixed top-0 left-0 right-0 z-50">


<div className="max-w-7xl mx-auto mt-5 px-5">


<div
className="
bg-white/90
backdrop-blur-xl
shadow-xl
rounded-full
px-6
py-3
flex
items-center
justify-between
"
>


<button
onClick={()=>scrollToSection("home")}
className="flex items-center gap-3"
>


<img
src={logo}
alt="Shaz Tree Landscaping"
className="
w-12
h-12
rounded-full
object-cover
border-2
border-emerald-600
"
/>


<div className="hidden sm:block">

<h2 className="font-black text-emerald-950">
Shaz Tree
</h2>

<p className="text-xs text-emerald-600">
Landscaping
</p>

</div>


</button>





<nav
className="
hidden
lg:flex
bg-emerald-50
rounded-full
px-3
py-2
gap-1
"
>


{
navLinks.map(link=>(

<button
key={link.id}
onClick={()=>scrollToSection(link.id)}

className={`
flex
items-center
gap-2
px-5
py-2
rounded-full
font-semibold
transition

${
active===link.id
?
"bg-emerald-700 text-white"
:
"text-gray-700 hover:bg-emerald-100"
}

`}
>


{link.icon}

{link.name}


</button>

))

}


</nav>






<a
href="tel:7163215999"
className="
hidden
lg:flex
items-center
gap-2
bg-emerald-700
text-white
px-6
py-3
rounded-full
font-bold
"
>


<FiPhone/>

Call Now

<FiArrowRight/>

</a>







<button
onClick={()=>setOpen(!open)}
className="lg:hidden text-emerald-900"
>

{
open
?
<FiX size={28}/>
:
<FiMenu size={28}/>
}

</button>



</div>



{
open &&

<div
className="
mt-3
bg-white
rounded-3xl
shadow-xl
p-5
lg:hidden
"
>


{
navLinks.map(link=>(


<button

key={link.id}

onClick={()=>scrollToSection(link.id)}

className="
flex
items-center
gap-3
w-full
py-3
font-semibold
text-gray-700
"

>

{link.icon}

{link.name}

</button>


))

}


</div>

}



</div>


</header>

  );

}


export default Navbar;