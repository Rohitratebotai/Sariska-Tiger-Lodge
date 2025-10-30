import Banner from '../../components/CommonComponents/banner/Banner'
import BannerImg from '../../assets/image.jpg'
import img1 from '../../assets/image2.jpg'
import img2 from '../../assets/image.jpg'
import TitleDesBtn from '../../components/CommonComponents/TitleDesBtn.tsx/TitleDesBtn';

type Experience = {
    title: string;
    description: string;
    image: string;
};

const experiences: Experience[] = [
    {
        title: "BONFIRE NIGHTS",
        description:
            "Evenings made extra special with cosy bonfire tales during cold winter nights while gazing at the starry sky.",
        image: BannerImg,
    },
    {
        title: "BUSH DINNERS",
        description:
            "Experience exquisite private dining to make you reminisce about the good times amidst the wild calls of nature.",
        image: img1,
    },
    {
        title: "GUIDED NATURE TRAILS",
        description:
            "Guided nature walks to reconnect with Nature. The diversity of fauna and flora in this unique concession truly comes alive when viewed on foot.",
        image: img2,
    },
    {
        title: "BONFIRE NIGHTS",
        description:
            "Evenings made extra special with cosy bonfire tales during cold winter nights while gazing at the starry sky.",
        image: BannerImg,
    },
    {
        title: "BUSH DINNERS",
        description:
            "Experience exquisite private dining to make you reminisce about the good times amidst the wild calls of nature.",
        image: img1,
    },
    {
        title: "GUIDED NATURE TRAILS",
        description:
            "Guided nature walks to reconnect with Nature. The diversity of fauna and flora in this unique concession truly comes alive when viewed on foot.",
        image: img2,
    },
    {
        title: "BUSH DINNERS",
        description:
            "Experience exquisite private dining to make you reminisce about the good times amidst the wild calls of nature.",
        image: img1,
    },
];



const Experiences: React.FC = () => {
    return (
        <section className='flex flex-col gap-10 md:gap-20'>
            <div>
                <Banner image={BannerImg} height="100vh" title='Experiences' />
            </div>

            <TitleDesBtn
                title='Experience'
                description='Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus ab illum in? Molestias ullam ipsam culpa adipisci. Tenetur ex temporibus in, commodi laborum placeat dolorum, eveniet saepe, consectetur hic unde!'
                primaryBtnText='Contact us'
            />

            <div className="w-full mx-auto grid grid-cols-1 md:grid-cols-3 md:gap-10 md:px-28 gap-20 px-4">
                {experiences.map((exp, idx) => (
                    <div key={idx} className="flex flex-col items-start text-left">
                        {/* Image */}
                        <div className="w-full h-72 md:h-96 overflow-hidden  shadow-md">
                            <img
                                src={exp.image}
                                alt={exp.title}
                                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
                            />
                        </div>

                        {/* Title */}
                        <h3 className="mt-4 text-lg md:text-xl font-bold tracking-wide text-gray-900">
                            {exp.title}
                        </h3>

                        {/* Description */}
                        <p className="mt-2 text-gray-700 leading-relaxed">
                            {exp.description}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Experiences