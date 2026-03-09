import { Helmet } from "react-helmet";
import Hero from "../section/Hero";
import FeaturedDestinations from "../section/FeaturedDestinations";
import FeaturedTours from "../section/FeaturedTours";
import Testimonials from "../section/Testimonials";
import CTA from "../section/CTA";

 function Home(){
    return (
     <div>
         <Helmet>
        <title>TravelSite | Best Travel Destinations</title>
        <meta
          name="description"
          content="Explore top travel destinations and tour packages around the world."
        />
      </Helmet>

      <Hero />

      <FeaturedDestinations />

      <FeaturedTours />

      <Testimonials />

      <CTA />

    </div>
    )
}
export default Home;