import EventCard from "@/components/EventCard"
import ExploreBtn from "@/components/ExploreBtn"
import { time } from "console"

const events = [
  {
    title: "JS Nation 2024",
    image: "/assets/public/images/event1.png",
    slug: "js-nation-2024",
    location: "Amsterdam, Netherlands",
    date: "2024-09-15",
    time: "10:00 AM",
  },
  {
    title: "React Summit 2024",
    image: "/assets/public/images/event2.png",
    slug: "react-summit-2024",
    location: "Berlin, Germany",
    date: "2024-10-05",
    time: "09:00 AM",
  },
  {
    title: "NodeConf EU 2024",
    image: "/assets/public/images/event3.png",
    slug: "nodeconf-eu-2024",
    location: "Dublin, Ireland",
    date: "2024-11-12",
    time: "02:00 PM",
  },
]

const page = () => {
  return (
<section>
  <h1 className="text-center">The Hub for Every Dev <br /> Event You Can't Miss</h1>
  <p className="text-center mt-5">Hackathons, Meetups, and Conferences, All in one place</p>

<ExploreBtn/>

<div className="space-y-7 mt-20">

<h3>Featured Events</h3>
<ul className="events">
  {events.map((event) => (
    <li key={event.slug}>
      <EventCard 
        title={event.title}
        image={event.image}
        slug={event.slug}
        location={event.location}
        date={event.date}
        time={event.time}
      />
    </li>
  ))}
</ul>
</div>
</section>
  )
}

export default page
