import React from "react";
import { Link } from "react-router-dom";
import { HiOutlineArrowRight } from "react-icons/hi";

const About = () => {
  return (
    <>
      <section className="about" id="about">
        <div className="container">
          <div className="banner">
            <div className="top">
              <h1 className="heading">ABOUT US</h1>
              <p>Fresh flavors. Flawless execution.</p>
            </div>
            <p className="mid">
              "At Fresh Food Restaurant, our mission is simple: to transform the freshest, highest-quality ingredients into unforgettable culinary experiences. Every dish, from our signature salads to our hearty entrees, is prepared with passion and a deep respect for natural flavors. We believe that good food is about honest ingredients, creativity, and sharing joy around the table. Come taste the difference that passion makes."
            </p>
            <Link to={"/menu"}>
              Explore Menu{" "}
              <span>
                <HiOutlineArrowRight />
              </span>
            </Link>
          </div>
          <div className="banner">
            <img src="/about.png" alt="about" />
          </div>
        </div>
      </section>
    </>
  );
};

export default About;