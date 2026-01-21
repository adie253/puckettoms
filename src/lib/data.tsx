import { Stethoscope, Activity, Bone, Skull, ShieldPlus, Moon, Smile, FilePlus, Clock, HeartPulse, ShieldCheck, FileText } from "lucide-react";

export const siteConfig = {
    name: "Dr. Todd Puckett, DMD",
    brandName: "Puckett Oral Surgery",
    phone: "904-743-5604",
    email: "hello@puckettoms.com",
    address: {
        line1: "Arlington Professional Park",
        line2: "Jacksonville, FL",
        full: "Arlington Professional Park, Jacksonville, FL"
    },
    socials: {
        facebook: "#",
        map: "#"
    }
};

export const navigation = {
    main: [
        { name: "Home", href: "/" },
        { name: "About Us", href: "/about" },
        { name: "Services", href: "/services" },
        { name: "Surgery Care", href: "/surgery-care" },
        { name: "Forms", href: "/forms" },
        { name: "Contact Us", href: "/contact" },
    ],
    footer: {
        patientInfo: [
            { name: "Surgery Care", href: "/surgery-care" },
            { name: "Patient Forms", href: "/forms" },
            { name: "Financial Policy", href: "/forms" },
            { name: "HIPAA Privacy", href: "/forms" },
        ],
        practice: [
            { name: "About Us", href: "/about" },
            { name: "Our Services", href: "/services" },
            { name: "Location", href: "/contact" },
            { name: "Contact Us", href: "/contact" },
        ]
    }
};

export const homeData = {
    hero: {
        badge: "Oral & Maxillofacial Surgery",
        title: <>Restoring Smiles with <br className="hidden md:block" /><span className="text-primary">Precision & Care</span></>,
        description: "Dr. Todd Puckett, DMD, provides expert surgical care including dental implants, wisdom teeth removal, and more in a comfortable setting.",
        cta: "Request Appointment",
        secondaryCta: "Our Services"
    },
    welcome: {
        title: "Welcome to Puckett Oral Surgery",
        description: [
            "Dr. Todd Puckett and staff welcome you to Puckett Oral Surgery. Our Jacksonville, Florida office is conveniently located in the Arlington Professional Park, just minutes from downtown and the Southside of Jacksonville.",
            "Our office features the Planmeca Promax 3D, 3D CT imaging and panoramic x-ray machine, ensuring precise diagnosis and treatment planning."
        ],
        features: [
            "Treating patients of all ages",
            "Convenient Arlington location",
            "Advanced 3D Imaging Technology",
            "Comfortable, patient-centered care"
        ]
    },
    testimonials: [
        {
            quote: "My dentist referred me to Dr. Puckett when I had my very first tooth ache. I was scared and extremely anxious. They took me in right away and relieved my pain. Overall Dr. Puckett and Erica did a tooth extraction, implant and treated me for a TMJ flare up. His office is professional and inviting. The staff is warm and authentic. In my experience their care and the office atmosphere replaced anxiety with relaxation. I highly recommend Dr. Puckett’s Oral Surgery practice to anyone.",
            author: "Nancy Loveland",
            role: "Patient",
            company: "",
        },
        {
            quote: "Dr. Puckett and his staff provide top notch service and care. They are very personable and eager to help you eliminate your concerns. Anytime I had an urgent issue, they were quick to try an accommodate me in their schedule. The front desk ladies were awesome with my insurance and very proficient with walking me through the billing and referral process. What really surprised me was that he prefers surgery as a last resort. He treatment got me back on track and under control in minimal time. I have relocated since and have yet to find a replacement for Dr. Todd Puckett that can even come close to the level of care he provides. I HIGHLY RECOMMEND THEM!",
            author: "Suay Al-Aziz",
            role: "Patient",
            company: "",
        },
    ],
    acceptedInsurance: [
        "Aetna", "Ameritas", "Assurant", "BC/BS FEP", "Cigna PO",
        "Connection Dental", "Guardian", "Delta", "Dental Health Alliance",
        "MetLife", "Humana", "Principal", "Mail Handlers",
        "Reliance Standard", "United Concordia"
    ]
};

export const aboutData = {
    bio: {
        title: "Dr. Todd Puckett, DMD",
        paragraphs: [
            "Dr. Puckett, DMD, graduated from the University of Wisconsin. After graduation he decided to pursue a career in the dental field. He attended The University of Medicine and Dentistry of New Jersey.",
            "Shortly after, Dr. Puckett enlisted in the United States Navy. He continued his education and completed his Oral Maxillofacial Surgery training and residency at the University of Tennessee."
        ],
        specializations: ["Oral Surgery", "Dental Implants", "Wisdom Teeth", "Anesthesia"]
    },
    practice: {
        title: "Our Practice",
        paragraphs: [
            "The office is conveniently located off of the Arlington Expressway. It is easily accessible from Downtown, Southside, Northside and the Beaches.",
            "Arlington Professional park is nestled away in a quiet, beautiful, natural setting, filled with trees and nature. We strive to create a calming atmosphere for all our patients."
        ],
        locationName: "Office of Todd Puckett, DMD"
    },
    timeline: [
        { year: "Education", title: "University of Wisconsin", description: "Graduated and decided to pursue a career in the dental field." },
        { year: "Medical School", title: "UMDNJ", description: "Attended The University of Medicine and Dentistry of New Jersey." },
        { year: "Service", title: "US Navy", description: "Enlisted in the United States Navy shortly after medical school." },
        { year: "Residency", title: "University of Tennessee", description: "Completed Oral Maxillofacial Surgery training and residency." },
    ]
};

export const surgeryData = {
    intro: "Your comfort and recovery are our top priorities. Follow these guidelines for a smooth surgical experience.",
    cards: [
        { icon: <Clock size={32} />, title: "Pre-Operative", desc: "Instructions to prepare for your surgery day." },
        { icon: <HeartPulse size={32} />, title: "Post-Operative", desc: "Care guidelines to ensure proper healing." },
        { icon: <ShieldCheck size={32} />, title: "Anesthesia", desc: "Information about your sedation options." }
    ],
    sections: [
        {
            title: "Before Surgery",
            items: [
                "Do not eat or drink (including water) for 8 hours prior to your appointment if you are undergoing IV sedation.",
                "Wear loose, comfortable clothing with short sleeves.",
                "Ensure you have a responsible adult to drive you home and stay with you for rest of the day.",
                "Take any prescribed medications as directed by Dr. Puckett."
            ]
        },
        {
            title: "After Surgery",
            items: [
                "Bite on the gauze pad placed over the surgical site for 30–60 minutes.",
                "Do not rinse or spit for 24 hours.",
                "Apply ice packs to the side of your face to minimize swelling (20 mins on, 20 mins off).",
                "Stick to soft foods and plenty of liquids. Avoid using straws.",
                "Take prescribed pain medication before the numbness wears off."
            ]
        }
    ]
};

export const formsData = [
    { name: "Financial Policy", size: "156 KB" },
    { name: "HIPAA Release Form", size: "245 KB" },
    { name: "Medical History Questionnaire", size: "320 KB" },
    { name: "Referral Form", size: "112 KB" },
];

export const services = [
    {
        icon: <Skull size={24} />,
        title: "Wisdom Teeth",
        description: "Expert removal of wisdom teeth to prevent pain, infection, and crowding. Safe and comfortable procedures.",
        slug: "wisdom-teeth",
    },
    {
        icon: <Smile size={24} />,
        title: "Tooth Extraction",
        description: "Gentle extraction procedures for damaged or problematic teeth, focusing on preserving surrounding tissue.",
        slug: "tooth-extraction",
    },
    {
        icon: <Smile size={24} />,
        title: "Dental Implants",
        description: "Permanent solutions for missing teeth. Restore your smile and functionality with long-lasting dental implants.",
        slug: "dental-implants",
    },
    {
        icon: <Activity size={24} />,
        title: "Oral Pathology",
        description: "Diagnosis and treatment of oral diseases. Early detection and management of pathological conditions.",
        slug: "oral-pathology",
    },
    {
        icon: <Bone size={24} />,
        title: "Bone Grafting",
        description: "Rebuilding bone structure to support implants or restore facial aesthetics after tooth loss.",
        slug: "bone-grafting",
    },
    {
        icon: <ShieldPlus size={24} />,
        title: "Tooth Replacement",
        description: "Various options including bridges and dentures to replace missing teeth and restore your bite.",
        slug: "tooth-replacement",
    },
    {
        icon: <Moon size={24} />,
        title: "Sedation",
        description: "Anesthesia services to ensure a relaxing and pain-free experience during your surgical procedure.",
        slug: "sedation",
    },
    {
        icon: <Stethoscope size={24} />,
        title: "TMJ Treatment",
        description: "Comprehensive care for Temporomandibular Joint disorders to relieve pain and improve jaw function.",
        slug: "tmj-treatment",
    },
    {
        icon: <FilePlus size={24} />,
        title: "Other Services",
        description: "Full scope oral and maxillofacial surgery including extractions, pre-prosthetic surgery, and more.",
        slug: "other-services",
    },
];

