import {
  FiPhone,
  FiMail,
  FiMapPin
} from "react-icons/fi";


function Contact() {


  return (

    <section
      id="contact"
      className="
      py-24
      bg-emerald-50
      "
    >


      <div
        className="
        max-w-7xl
        mx-auto
        px-6
        grid
        lg:grid-cols-2
        gap-12
        items-start
        "
      >



        {/* Left Content */}


        <div
          className="
          text-emerald-950
          "
        >


          <span
            className="
            text-emerald-700
            uppercase
            tracking-wider
            font-bold
            text-sm
            "
          >

            Contact Shaz Tree & Landscaping

          </span>





          <h2
            className="
            mt-4
            text-4xl
            md:text-5xl
            font-black
            leading-tight
            text-emerald-950
            "
          >

            Get Your Free
            <br />
            Tree Service Estimate

          </h2>





          <p
            className="
            mt-4
            text-gray-600
            text-lg
            leading-relaxed
            max-w-lg
            "
          >

            Need professional tree care or landscaping
            services? Contact our team today and get
            a free consultation for your property.

          </p>







          {/* Contact Details */}


          <div
            className="
            mt-5
            space-y-4
            "
          >




            {/* Phone */}


            <div
              className="
              flex
              items-center
              gap-4
              "
            >

              <div
                className="
                w-12
                h-12
                rounded-full
                bg-emerald-700
                text-white
                flex
                items-center
                justify-center
                "
              >

                <FiPhone size={20}/>

              </div>



              <div>

                <p
                  className="
                  text-gray-500
                  text-sm
                  "
                >

                  Call Us

                </p>


                <p
                  className="
                  font-bold
                  text-emerald-950
                  "
                >

                  716-321-5999

                </p>

              </div>


            </div>








            {/* Email */}



            <div
              className="
              flex
              items-center
              gap-4
              "
            >

              <div
                className="
                w-12
                h-12
                rounded-full
                bg-emerald-700
                text-white
                flex
                items-center
                justify-center
                "
              >

                <FiMail size={20}/>

              </div>




              <div>

                <p
                  className="
                  text-gray-500
                  text-sm
                  "
                >

                  Email

                </p>


                <p
                  className="
                  font-bold
                  text-emerald-950
                  "
                >

                  

                </p>


              </div>


            </div>








            {/* Location */}



            <div
              className="
              flex
              items-center
              gap-4
              "
            >

              <div
                className="
                w-12
                h-12
                rounded-full
                bg-emerald-700
                text-white
                flex
                items-center
                justify-center
                "
              >

                <FiMapPin size={20}/>

              </div>




              <div>

                <p
                  className="
                  text-gray-500
                  text-sm
                  "
                >

                  Location

                </p>


                <p
                  className="
                  font-bold
                  text-emerald-950
                  "
                >

                 9950 county rd Clarence, Buffalo,
                 New York

                </p>


              </div>


            </div>



          </div>




        </div>








        {/* GHL Form */}



        <div
          className="
          bg-white
          rounded-3xl
          p-6
          shadow-xl
          border
          border-emerald-100
          overflow-hidden
          "
        >



          <h3
            className="
            text-2xl
            font-black
            text-emerald-950
            mb-5
            "
          >

            Request Free Estimate

          </h3>





          <iframe

            src="https://link.kdlead.com/widget/form/C9G82jkZvTAdF0WpgGDL"

            style={{
              width: "100%",
              height: "1050px",
              border: "none",
              borderRadius: "8px",
              overflow: "hidden"
            }}

            scrolling="no"

            id="inline-C9G82jkZvTAdF0WpgGDL"

            title="Shaz Tree & Landscaping"

          />



        </div>




      </div>



    </section>

  );

}


export default Contact;