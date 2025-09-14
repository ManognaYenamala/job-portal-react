import { IconBriefcase, IconMapPin, IconRecharging, IconSearch } from "@tabler/icons-react";

export const companies=["amazon","figma","netflix","meta","microsoft","pinterest","slack","spotify","oracle","walmart"];

export const work=[
    {"name":"Build Your Resume",
      "desc":"Create a standout resume with your skills."
    },
    {"name":"Apply for Job",
      "desc":"Find and apply for jobs that match your skills."
    },
    {"name":"Get Hired",
      "desc":"Connect with employees and start your new job."
    },
]

export const jobCategory = [
  { id: 1, name: "Software Development",jobs:"10K+" },
  { id: 2, name: "Data Science",jobs:"900K+" },
  { id: 3, name: "Marketing",jobs:"1.5K+" },
  { id: 4, name: "Sales" ,jobs:"300K+"},
  { id: 5, name: "Customer Support",jobs:"11K+" },
  { id: 6, name: "Human Resources",jobs:"20K+" },
  { id: 7, name: "Finance" ,jobs:"50K+"},
  { id: 8, name: "Design" ,jobs:"1.1K+"},
  { id: 9, name: "Product Management",jobs:"12.5K+" },
  { id: 10, name: "Operations",jobs:"6K+" }
];
export const testimonials = [
  {
    id: 1,
    name: "Alice Johnson",
    role: "Software Engineer",
    rating:4,
    company: "TechCorp",
    testimonial: "This platform helped me land my dream job in just two weeks. The user experience is fantastic!",
    avatar: "avatar1.jpg"
  },
  {
    id: 2,
    name: "Brian Lee",
    role: "Marketing Manager",
    rating:3.5,
    company: "CreativeWorks",
    testimonial: "I've used several job portals, but this one stands out for its quality job listings and support.",
    avatar: "avatar2.png"
  },
  {
    id: 3,
    name: "Clara Smith",
    role: "Data Analyst",
    rating :4.5,
    company: "DataWiz",
    testimonial: "Very intuitive and easy to use. Found a position that fits my skills perfectly!",
    avatar: "avatar3.jpg"
  }
];
export const footerLinks=[
  {title:"product", links:["Find Job","Find Company","Find Employee"]},
  {title:"Company", links:["About Us","Contact Us","Privacy Policy","Terms & Conditions"]},
  {title:"Support", links:["Help & Support","Feedback","FAQs"]},
];
export const dropdownData =[
  {title:"Job Title", icon:IconSearch,options:["Designer","Developer","Product Manager","Marketing Specialist","Data Analyst","Sales Executive","Content Writer","Customer Support"]},
  {title:"Location",icon:IconMapPin,options:["Delhi","New York","San Francisco","London","Berlin","Tokyo","Sydney","Toronto","Hyderabad","Bengaluru","Chennai","Mumbai","Gujarat"]},
  {title:"Experience",icon:IconBriefcase,options:["Entry Level","Intermediate","Expert"]},
  {title:"Job Type",icon:IconRecharging,options:["Full Time","Part Time","Contract","Freelance","Internship"]},
];
export const jobList=[
  {
    jobTitle:"Product Designer",
    company:"microsoft",
    applicants:25,
    experience:"Entry Level",
    jobType:"Full Time",
    location:"New York",
    package:"32 LPA",
    posted:12,
    description:"Meta is seeking a Product Designer to join our team.You'll be working on designing user-centric interfaces for our blockchain wallet platform."
  },
  {
    jobTitle:"Sr. UX Designer",
    company:"netflix",
    applicants:14,
    experience:"Expert",
    jobType:"Part Time",
    location:"San Francisco",
    package:"40 LPA",
    posted:5,
    description:"Netflix is seeking a Product Designer to join our team."
  },
  {
    jobTitle:"Product Designer",
    company:"meta",
    applicants:25,
    experience:"Entry Level",
    jobType:"Full Time",
    location:"New York",
    package:"32 LPA",
    posted:12,
    description:"Meta is seeking a Product Designer to join our team."
  },
  {
    jobTitle:"Associate Software Developer",
    company:"oracle",
    applicants:25,
    experience:"Entry Level",
    jobType:"Full Time",
    location:"Mumbai",
    package:"32 LPA",
    posted:12,
    description:"Oracle is seeking a Associate software developer to join our team."
  },
  {
    jobTitle:"Software Development Engineer",
    company:"spotify",
    applicants:25,
    experience:"Expert",
    jobType:"Full Time",
    location:"New York",
    package:"15 LPA",
    posted:100,
    description:"Spotify is seeking a Product Designer to join our team."
  },
  {
    jobTitle:"Product Designer",
    company:"meta",
    applicants:25,
    experience:"Entry Level",
    jobType:"Full Time",
    location:"New York",
    package:"32 LPA",
    posted:12,
    description:"Meta is seeking a Product Designer to join our team."
  },
]
