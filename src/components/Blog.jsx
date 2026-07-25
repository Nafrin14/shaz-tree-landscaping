import { useState } from "react";

import {
  FiArrowRight,
  FiCalendar,
} from "react-icons/fi";

import treeRemoval from "../assets/images/tree-removal.webp";
import treeTrimming from "../assets/images/tree-trimming.webp";
import landscaping from "../assets/images/landscaping.webp";


function Blog() {


  const [expanded, setExpanded] = useState(null);



  const posts = [


    {
      title: "Signs You Need Professional Tree Removal",

      date: "July 2026",

      image: treeRemoval,

      text:
        "Learn the warning signs of damaged or dangerous trees and when professional removal is the safest option.",

      fullText:
        "Trees that are damaged, diseased, or leaning can become dangerous for your property. Professional tree removal helps protect your home, improve safety, and maintain a clean outdoor environment."
    },



    {
      title: "How Regular Tree Trimming Improves Tree Health",

      date: "June 2026",

      image: treeTrimming,

      text:
        "Proper tree trimming helps maintain healthy growth, improves appearance, and protects your property.",

      fullText:
        "Regular trimming removes unhealthy branches, improves sunlight exposure, and helps trees grow stronger. Our experts provide safe trimming solutions for residential and commercial properties."
    },



    {
      title: "Transform Your Yard With Professional Landscaping",

      date: "May 2026",

      image: landscaping,

      text:
        "Discover how professional landscaping can create a beautiful, functional, and valuable outdoor space.",

      fullText:
        "A well-designed landscape improves your property's appearance and value. Our landscaping services create beautiful outdoor areas with proper planning and expert care."
    }


  ];




  return (


    <section

      id="blog"

      className="
      relative
      py-24
      bg-gradient-to-br
      from-emerald-50
      via-white
      to-emerald-100
      overflow-hidden
      "

    >



      {/* Background Design */}


      <div

        className="
        absolute
        top-0
        right-0
        w-96
        h-96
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
        left-0
        w-72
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

            Our Blog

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

            Tree Care Tips &
            <br />
            Landscaping Insights

          </h2>





          <p

            className="
            mt-5
            text-gray-600
            text-lg
            "

          >

            Helpful information and expert advice to keep
            your trees healthy and your property beautiful.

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

            posts.map((post,index)=>(


              <article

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
                  h-60
                  overflow-hidden
                  "

                >


                  <img

                    src={post.image}

                    alt={post.title}

                    className="
                    w-full
                    h-full
                    object-cover
                    group-hover:scale-110
                    transition
                    duration-500
                    "

                  />


                </div>









                {/* Content */}



                <div

                  className="
                  p-6
                  "

                >





                  <div

                    className="
                    flex
                    items-center
                    gap-2
                    text-emerald-700
                    text-sm
                    font-semibold
                    "

                  >

                    <FiCalendar />

                    {post.date}


                  </div>








                  <h3

                    className="
                    mt-4
                    text-2xl
                    font-black
                    text-emerald-950
                    leading-tight
                    "

                  >

                    {post.title}


                  </h3>








                  <p

                    className="
                    mt-4
                    text-gray-600
                    leading-relaxed
                    "

                  >


                    {post.text}



                    {

                      expanded === index &&

                      (

                        <span

                          className="
                          block
                          mt-4
                          text-gray-700
                          "

                        >

                          {post.fullText}

                        </span>

                      )

                    }


                  </p>








                  <button

                    onClick={() =>
                      setExpanded(
                        expanded === index ? null : index
                      )
                    }

                    className="
                    mt-6
                    inline-flex
                    items-center
                    gap-2
                    text-emerald-700
                    font-bold
                    hover:text-emerald-900
                    transition
                    "

                  >


                    {

                      expanded === index

                      ? "Read Less"

                      : "Read More"

                    }



                    <FiArrowRight

                      className={`
                      transition
                      ${
                        expanded === index
                        ? "rotate-90"
                        : ""
                      }
                      `}

                    />


                  </button>





                </div>




              </article>


            ))

          }



        </div>




      </div>




    </section>


  );

}


export default Blog;