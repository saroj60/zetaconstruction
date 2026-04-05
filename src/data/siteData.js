import industrialImg from '../assets/Industrial-Civil-Construction.jpg'
import archImg from '../assets/architecture-1.jpg'

export const siteData = {
    company: {
        name: "Zeta Engineering & Civil Construction",
        shortName: "Zeta Engineering",
        estd: "2019",
        location: "Pokhara-5, Kaski",
    },
    
    stats: [
        { label: "Years Experience", value: "15+" },
        { label: "Projects Completed", value: "450+" },
        { label: "Industry Awards", value: "20+" },
        { label: "Quality Focused", value: "100%" }
    ],

    categories: ["All", "Industrial", "Civil", "Infrastructure", "Commercial"],

    projects: [
        {
            id: 1,
            title: "Dubai Marina Expansion",
            category: "Infrastructure",
            description: "Structural Engineering / Waterfront Infrastructure",
            image: "https://images.unsplash.com/photo-1590644365607-1c5a71d69077?auto=format&fit=crop&q=80&w=1000"
        },
        {
            id: 2,
            title: "Zeta Industrial Hub",
            category: "Industrial",
            description: "Civil Construction / Project Management",
            image: "https://images.unsplash.com/photo-1503387762-592dea58ef23?auto=format&fit=crop&q=80&w=1000"
        },
        {
            id: 3,
            title: "Heritage Plaza",
            category: "Commercial",
            description: "Modern Retail Space Architecture",
            image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1000"
        },
        {
            id: 4,
            title: "Kaski Hydro Project",
            category: "Infrastructure",
            description: "Renewable Energy Support Structure",
            image: "https://images.unsplash.com/photo-1508615070457-7baeba4003ab?auto=format&fit=crop&q=80&w=1000"
        },
        {
            id: 5,
            title: "Lakeside Residencies",
            category: "Civil",
            description: "Multi-story Residential Complex",
            image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1000"
        }
    ],

    services: [
        {
            id: 1,
            title: "Industrial Civil Works",
            description: "Specialized foundations, seismic retrofitting, and heavy-duty industrial floorings for refineries and manufacturing plants.",
            image: industrialImg
        },
        {
            id: 2,
            title: "Structural Engineering",
            description: "Advanced structural analysis and reinforced concrete design for complex high-rise and industrial skeletons.",
            image: "https://images.unsplash.com/photo-1541976590-713941681591?auto=format&fit=crop&q=80&w=800"
        },
        {
            id: 3,
            title: "Infrastructure & Roads",
            description: "Large-scale highway connectivity, bridge engineering, and sustainable urban drainage systems.",
            image: "https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&q=80&w=800"
        },
        {
            id: 4,
            title: "Commercial Construction",
            description: "Turnkey solutions for modern retail spaces, corporate headquarters, and high-performance glass facades.",
            image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800"
        },
        {
            id: 5,
            title: "Project Management",
            description: "Comprehensive oversight including cost control, safety auditing, and multi-disiplinary coordination.",
            image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=800"
        },
        {
            id: 6,
            title: "Architectural Consultancy",
            description: "Modern minimalist design integration with structural feasibility for iconic landmark developments.",
            image: archImg
        },
        {
            id: 7,
            title: "Soil & Site Analysis",
            description: "Geotechnical reporting, topography surveying, and underground utility mapping for site readiness.",
            image: "https://images.unsplash.com/photo-1579487785973-74d287bc89d8?auto=format&fit=crop&q=80&w=800"
        },
        {
            id: 8,
            title: "Interior Turnkey Solutions",
            description: "Bespoke executive interiors, industrial-grade fit-outs, and smart-building automation integration.",
            image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800"
        },
        {
            id: 9,
            title: "Real Estate Development",
            description: "End-to-end real estate solutions, from land acquisition and urban planning to premium residential and commercial sales.",
            image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800"
        }
    ],

    testimonials: [
        {
            id: 1,
            name: "Rajesh Thapa",
            designation: "Managing Director, Global Infra",
            quote: "Zeta Engineering delivered beyond our expectations. Their technical precision in structural design is unparalleled in Pokhara.",
            avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200"
        },
        {
            id: 2,
            name: "Sarah Jenkins",
            designation: "Project Head, Urban Dev",
            quote: "The team's commitment to safety and deadlines made them our go-to partner for the Lakeside Expansion. Highly professional.",
            avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200"
        },
        {
            id: 3,
            name: "Binod Sharma",
            designation: "CEO, Sharma Industries",
            quote: "Professionalism at its best. From initial consultancy to final handover, Zeta maintained total transparency and excellence.",
            avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200"
        }
    ],

    clients: [
        { id: 1, name: "AECOM", logo: "https://logo.clearbit.com/aecom.com" },
        { id: 2, name: "Bechtel", logo: "https://logo.clearbit.com/bechtel.com" },
        { id: 3, name: "Caterpillar", logo: "https://logo.clearbit.com/caterpillar.com" },
        { id: 4, name: "Vinci", logo: "https://logo.clearbit.com/vinci.com" },
        { id: 5, name: "John Deere", logo: "https://logo.clearbit.com/deere.com" },
        { id: 6, name: "L&T", logo: "https://logo.clearbit.com/larsentoubro.com" }
    ]
};
