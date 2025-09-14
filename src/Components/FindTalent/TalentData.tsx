import { IconMapPin, IconRecharging, IconSearch } from "@tabler/icons-react"

const profile={
    name: "Jarrod Wood",
    role:"Software Engineer",
    company:"google",
    location:"New York, United States",
    about:"As a Software  Engineer at Google, I specialize in building scalable and high-performance applications. My expertise lies in integrating front-end and back-end technologies to deliver seamless user experiences.",
    skills:["React","SpringBoot","MongoDB","HTML","CSS","JavaScript","Node.js","Express","MySQL"],
    experience:[
        {
            title: "Software Engineer II",
            company: "amazon",
            location:"California",
            startDate:"Apr 2022",
            endDate:"present",
            description:"As a Software  Engineer at Google, I specialize in building scalable and high-performance applications. My expertise lies in integrating front-end and back-end technologies to deliver seamless user experiences.",
        }
    ],
    certifications:[
        {
            name:"Walmart Professional Cloud Architect",
            issuer:"walmart",
            issueDate:"Aug 2023",
            certificateID:"FJOEIJFN",
        },
        {
            name:"Basics of Java",
            issuer:"oracle",
            issueDate:"Jun 2022",
            certificateID:"FJOIYUTUF",
        }
    ]

}
const talents=[
    {name:"Jarrod Wood",
        role:"Software Engineer",
        company:"slack",
        topSkills:["React","Java","SpringBoot"],
        about:"As a Software Engineer at Google, I specialize in building scalable and high performance applications.",
        expectedCtc: "48 - 60 LPA",
        location:"New York, United States",
        image:"avatar3.jpg",
    },
    {name:"Alice Johnson",
        role:"Software Engineer",
        company:"Meta",
        topSkills:["HTML","CSS","JavaScript"],
        about:"As a Software Engineer at Google, I specialize in building scalable and high performance applications.",
        expectedCtc: "15 - 20 LPA",
        location:"New York, United States",
        image:"avatar1.jpg",
    },
    {name:"Dakota Johnsson",
        role:"DevOps Engineer",
        company:"netflix",
        topSkills:["HTML","CSS","JavaScript"],
        about:"As a Software Engineer at Google, I specialize in building scalable and high performance applications.",
        expectedCtc: "13 - 28 LPA",
        location:"New York, United States",
        image:"avatar2.png",
    },
    
]
const searchFields=[
    {title:"Job Title",icon:IconSearch,options:['Designer','Developer','Product Manager','Marketing Specialist','Data Analyst']},
    {title:"Location",icon:IconMapPin,options:['Delhi','Mumbai','Hyderabad','Bengaluru','New York','San Francisco','London']},
    {title:"Skills",icon:IconRecharging,options:['HTML','CSS','JavaScript','React','Angular','Node.js','Python','Java','Ruby','PHP','SQL','MongoDB','Git','API Development','Testing and Debugging','Agile Methodologies','DevOps','AWS','Azure','Google Cloud']}
]


export {profile,talents,searchFields};