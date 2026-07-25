import heroImage from "../assets/images/hero1.webp";

import {
  FiArrowRight,
  FiPhone,
} from "react-icons/fi";

function Hero() {
  return (
    <section
      id="home"
      className="
      relative
      min-h-screen
      flex
      items-center
      overflow-hidden
      "
    >
      {/* Hero Background Image */}

      <img
        src={heroImage}
        alt="Shaz Tree & Landscaping"
        className="
        absolute
        inset-0
        w-full
        h-full
        object-cover
        "
      />

      {/* Dark Overlay */}

      <div
        className="
        absolute
        inset-0
        bg-black/40
        "
      />

      {/* Green Gradient Overlay */}

      <div
        className="
        absolute
        inset-0
        bg-gradient-to-r
        from-emerald-950/80
        via-emerald-900/40
        to-transparent
        "
      />

      {/* Content */}

      <div
        className="
        relative
        z-10
        max-w-7xl
        mx-auto
        w-full
        px-6
        pt-28
        "
      >
        <div
          className="
          max-w-3xl
          text-white
          "
        >
          {/* Badge */}

          <span
            className="
            inline-flex
            px-5
            py-2
            rounded-full
            bg-emerald-600/20
            backdrop-blur-md
            border
            border-emerald-300/40
            text-white
            font-semibold
            text-sm
            mb-6
            "
          >
            Professional Tree & Landscaping Experts
          </span>

          {/* Heading */}

          <h1
            className="
            text-5xl
            md:text-7xl
            font-black
            leading-tight
            "
          >
            Transform Your
            <br />
            Outdoor Space
            <br />
            With Expert Care
          </h1>

          {/* Description */}

          <p
            className="
            mt-6
            text-lg
            md:text-xl
            text-white/90
            max-w-xl
            leading-relaxed
            "
          >
            Shaz Tree & Landscaping provides reliable
            tree care, landscaping solutions, and
            outdoor maintenance services designed
            to keep your property beautiful and safe.
          </p>

          {/* Buttons */}

          <div
            className="
            mt-8
            flex
            flex-wrap
            gap-4
            "
          >
            <a
              href="#contact"
              className="
              flex
              items-center
              gap-2
              bg-emerald-700
              hover:bg-emerald-800
              text-white
              px-8
              py-4
              rounded-full
              font-bold
              shadow-xl
              transition-all
              duration-300
              hover:-translate-y-1
              "
            >
              Get Free Estimate

              <FiArrowRight />
            </a>

            <a
              href="tel:716-321-5999"
              className="
              flex
              items-center
              gap-2
              bg-white
              text-emerald-800
              px-8
              py-4
              rounded-full
              font-bold
              shadow-xl
              hover:bg-emerald-50
              transition-all
              duration-300
              hover:-translate-y-1
              "
            >
              <FiPhone />

              Call Now
            </a>
          </div>

          {/* Stats */}

          <div
            className="
            mt-14
            flex
            flex-wrap
            gap-12
            "
          >
            <div>
              <h3
                className="
                text-4xl
                font-black
                text-emerald-300
                "
              >
                10+
              </h3>

              <p
                className="
                text-white/80
                "
              >
                Years Experience
              </p>
            </div>

            <div>
              <h3
                className="
                text-4xl
                font-black
                text-emerald-300
                "
              >
                500+
              </h3>

              <p
                className="
                text-white/80
                "
              >
                Projects Completed
              </p>
            </div>

            <div>
              <h3
                className="
                text-4xl
                font-black
                text-emerald-300
                "
              >
                100%
              </h3>

              <p
                className="
                text-white/80
                "
              >
                Customer Satisfaction
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;