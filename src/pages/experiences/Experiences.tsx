import Banner from '../../components/CommonComponents/banner/Banner'
import BannerImg from '../../assets/property_images/img_13.jpeg'
import img1 from '../../assets/property_images/img_1.jpeg'
import img2 from '../../assets/property_images/img_12.jpeg'
import img3 from '../../assets/property_images/img_10.jpeg'
import img4 from '../../assets/property_images/img_11.jpeg'
import img5 from '../../assets/property_images/img_9.jpeg'
import img6 from '../../assets/property_images/img_2.jpeg'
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
            "Unwind under the starlit Sariska sky as you gather around a warm bonfire. Enjoy conversations, music, and the soothing wilderness ambience—perfect for chilly evenings.",
        image: BannerImg,
    },
    {
        title: "BUSH DINNERS",
        description:
            "Indulge in a unique outdoor dining experience surrounded by nature. Our bush dinners are crafted to offer privacy, warmth, and unforgettable moments amidst the wilderness.",
        image: img1,
    },
    {
        title: "GUIDED NATURE TRAILS",
        description:
            "Explore the rich flora and fauna of Sariska with our guided nature walks. Discover hidden trails, spot birds, and reconnect with nature at your own pace.",
        image: img2,
    },
    {
        title: "SUNSET POINTS",
        description:
            "Witness breathtaking views of the Aravalli ranges as the sky transforms with evening colors. A perfect experience for photography lovers and peaceful evening seekers.",
        image: img4,
    },
    {
        title: "PRIVATE DINING EXPERIENCES",
        description:
            "Enjoy a beautifully curated private dining setup—ideal for couples, celebrations, or families seeking a personalised culinary moment in nature.",
        image: img3,
    },
    {
        title: "JUNGLE BIRDING",
        description:
            "Sariska is home to a stunning variety of resident and migratory birds. Our guided bird-watching sessions help you spot rare species in their natural habitat.",
        image: img5,
    },
    {
        title: "WILDERNESS PICNICS",
        description:
            "Spend a relaxed afternoon with a curated picnic basket at scenic spots around the lodge. Perfect for families and groups seeking a peaceful nature escape.",
        image: img6,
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