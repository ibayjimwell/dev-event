export interface Event {
  title: string;
  image: string;
  slug: string;
  location: string;
  date: string;
  time: string;
}

export const events: Event[] = [
  {
    title: "React Summit 2024",
    image: "/images/event1.png",
    slug: "react-summit-2024",
    location: "Amsterdam, Netherlands",
    date: "September 12-14, 2024",
    time: "09:00 AM - 06:00 PM",
  },
  {
    title: "Web3 Developer Conference",
    image: "/images/event2.png",
    slug: "web3-dev-conf",
    location: "San Francisco, CA",
    date: "October 8-10, 2024",
    time: "08:30 AM - 05:30 PM",
  },
  {
    title: "JSConf EU 2024",
    image: "/images/event3.png",
    slug: "jsconf-eu-2024",
    location: "Berlin, Germany",
    date: "November 5-7, 2024",
    time: "09:00 AM - 07:00 PM",
  },
  {
    title: "DevOps Days New York",
    image: "/images/event4.png",
    slug: "devops-days-ny",
    location: "New York, NY",
    date: "September 24-25, 2024",
    time: "08:00 AM - 06:00 PM",
  },
  {
    title: "Next.js Conf 2024",
    image: "/images/event5.png",
    slug: "nextjs-conf-2024",
    location: "San Francisco, CA",
    date: "October 24-25, 2024",
    time: "09:00 AM - 05:00 PM",
  },
  {
    title: "TypeScript Congress 2024",
    image: "/images/event6.png",
    slug: "typescript-congress-2024",
    location: "Munich, Germany",
    date: "December 3-5, 2024",
    time: "09:00 AM - 06:00 PM",
  },
];
