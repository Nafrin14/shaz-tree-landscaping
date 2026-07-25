import {
  FiScissors,
  FiTrash2,
  FiTool,
  FiDroplet,
  FiHome,
  FiAlertTriangle,
} from "react-icons/fi";

import treeRemoval from "../assets/images/tree-removal.webp";
import treeTrimming from "../assets/images/tree-trimming.webp";
import stumpGrinding from "../assets/images/stump-grinding.webp";
import landscaping from "../assets/images/landscaping.webp";
import propertycare from "../assets/images/property-care.webp";
import emergencyTree from "../assets/images/emergency-tree.webp";


function Services() {


  const services = [

    {
      title: "Tree Removal",
      text:
        "Safe and professional tree removal services for damaged or unwanted trees.",
      image: treeRemoval,
      icon: <FiTrash2 />,
    },


    {
      title: "Tree Trimming",
      text:
        "Improve tree health and appearance with expert trimming solutions.",
      image: treeTrimming,
      icon: <FiScissors />,
    },


    {
      title: "Stump Grinding",
      text:
        "Remove old stumps and restore your outdoor space quickly.",
      image: stumpGrinding,
      icon: <FiTool />,
    },


    {
      title: "Emergency Tree Service",
      text:
        "Fast response tree services for storm damage, fallen trees, and urgent situations.",
      image: emergencyTree,
      icon: <FiAlertTriangle />,
    },


    {
      title: "Landscaping",
      text:
        "Create beautiful outdoor areas with professional landscaping solutions.",
      image: landscaping,
      icon: <FiHome />,
    },


    {
      title: "Property Care",
      text:
        "Complete outdoor maintenance solutions to keep your property clean and attractive.",
      image: propertycare,
      icon: <FiDroplet />,
    },

  ];



  return (

    <section
      id="services"
      className="
      relative
      py-24
      bg-gradient-to-b
      from-white
      via-emerald-50
      to-emerald-100
      overflow-hidden
      "
    >



      {/* Background Design */}


      <div
        className="
        absolute
        top-0
        left-0
        w-80
        h-80
        bg-emerald-200
        rounded-full
        blur-3xl
        opacity-40
        "
      />


      <div
        className="
        absolute
        bottom-0
        right-0
        w-96
        h-96
        bg-emerald-100
        rounded-full
        blur-3xl
        opacity-50
        "
      />





      <div
        className="
        relative
        z-10
        max-w-7xl
        mx-auto
        px-6
        "
      >





        {/* Heading */}


        <div
          className="
          text-center
          max-w-3xl
          mx-auto
          mb-14
          "
        >


          <span
            className="
            text-emerald-700
            font-bold
            uppercase
            text-sm
            tracking-wider
            "
          >

            Our Services

          </span>





          <h2
            className="
            mt-4
            text-4xl
            md:text-5xl
            font-black
            text-emerald-950
            leading-tight
            "
          >

            Complete Tree &
            <br />
            Landscaping Solutions

          </h2>





          <p
            className="
            mt-5
            text-gray-600
            text-lg
            "
          >

            Professional services designed to keep
            your property safe, healthy, and beautiful.

          </p>


        </div>









        {/* Cards */}



        <div
          className="
          grid
          md:grid-cols-2
          lg:grid-cols-3
          gap-8
          "
        >


          {
            services.map((service,index)=>(


              <div

                key={index}

                className="
                group
                bg-white
                rounded-3xl
                overflow-hidden
                shadow-lg
                border
                border-emerald-100
                hover:shadow-2xl
                hover:-translate-y-2
                transition-all
                duration-300
                "

              >




                {/* Image */}



                <div
                  className="
                  relative
                  h-60
                  overflow-hidden
                  "
                >



                  <img

                    src={service.image}

                    alt={service.title}

                    className="
                    w-full
                    h-full
                    object-cover
                    group-hover:scale-110
                    transition
                    duration-500
                    "

                  />





                  <div

                    className="
                    absolute
                    bottom-5
                    left-5
                    w-14
                    h-14
                    rounded-2xl
                    bg-emerald-700
                    text-white
                    flex
                    items-center
                    justify-center
                    text-2xl
                    shadow-xl
                    "

                  >

                    {service.icon}

                  </div>



                </div>







                {/* Content */}



                <div
                  className="
                  p-6
                  "
                >



                  <h3

                    className="
                    text-2xl
                    font-black
                    text-emerald-950
                    "

                  >

                    {service.title}

                  </h3>






                  <p

                    className="
                    mt-3
                    text-gray-600
                    leading-relaxed
                    "

                  >

                    {service.text}

                  </p>







                  <a

                    href="#contact"

                    className="
                    mt-5
                    inline-flex
                    items-center
                    gap-2
                    text-emerald-700
                    font-bold
                    hover:text-emerald-900
                    transition
                    "

                  >

                    Learn More →

                  </a>





                </div>



              </div>


            ))
          }



        </div>




      </div>




    </section>

  );

}


export default Services;