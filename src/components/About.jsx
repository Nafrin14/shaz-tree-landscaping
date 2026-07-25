import aboutImage from "../assets/images/about.webp";
import {
  FiCheckCircle,
} from "react-icons/fi";

function About() {
const points = [
    "Professional tree care specialists",
    "Safe and reliable service",
    "Residential & commercial solutions",
    "Quality work with customer satisfaction",
  ];

  return (

    <section id="about"
    className="relative py-24 bg-gradient-to-br from-emerald-50 via-white to-emerald-100 overflow-hidden ">

{/* Background Design */}

<div className=" absolute top-0 right-0 w-96 h-96 bg-emerald-200 rounded-full blur-3xl opacity-40 "/>
<div className=" absolute bottom-0 left-0 w-72
 h-72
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
        grid
        lg:grid-cols-2
        gap-14
        items-center
        "
      >



        {/* Image */}


        <div
          className="
          relative
          "
        >


          <div
            className="
            absolute
            -bottom-8
            -left-8
            w-48
            h-48
            bg-emerald-200
            rounded-full
            "
          />



          <img

            src={aboutImage}

            alt="Shaz Tree & Landscaping Team"

            className="
            relative
            rounded-[2.5rem]
            shadow-2xl
            w-full
            h-[500px]
            object-cover
            "

          />


        </div>







        {/* Content */}


        <div>


          <span
            className="
            text-emerald-700
            font-bold
            uppercase
            tracking-wider
            text-sm
            "
          >

            About Shaz Tree & Landscaping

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

            Creating Beautiful

            <br />

            Outdoor Spaces

            <br />

            With Expert Care

          </h2>





          <p
            className="
            mt-6
            text-gray-600
            text-lg
            leading-relaxed
            "
          >

            We provide professional tree services and
            landscaping solutions that improve the
            safety, beauty, and value of your property.
            Our experienced team focuses on quality,
            precision, and dependable service.

          </p>






          <div
            className="
            mt-8
            space-y-4
            "
          >

            {
              points.map((item,index)=>(

                <div
                  key={index}
                  className="
                  flex
                  items-center
                  gap-3
                  "
                >

                  <FiCheckCircle
                    className="
                    text-emerald-600
                    text-xl
                    "
                  />


                  <span
                    className="
                    text-gray-700
                    font-medium
                    "
                  >

                    {item}

                  </span>


                </div>

              ))
            }


          </div>



        </div>



      </div>



    </section>

  );

}


export default About;