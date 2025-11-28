import Banner from "../../components/CommonComponents/banner/Banner"
import BannerImg from '../../assets/property_images/img_5.jpeg'
import TitleDesBtn from "../../components/CommonComponents/TitleDesBtn.tsx/TitleDesBtn"
import InfoSection from "../../components/CommonComponents/ImageInfoSection/ImageInfoSection"
import Img from '../../assets/property_images/img_9.jpeg'
import Img2 from '../../assets/property_images/img_4.jpeg'


const Accommodation = () => {
    return (
        <section className="flex flex-col gap-14 md:gap-20">
            <div>
                <Banner title="Accommodation" image={BannerImg} />
            </div>
            <div>
                <TitleDesBtn
                    title="ACCOMMODATION"
                    description="Sariska Tiger Lodge offers a blend of comfort and wilderness through thoughtfully designed cottages, safari tents, and an exclusive family suite with a private pool. Each stay ensures privacy, warmth, and breathtaking views of the Aravalli landscape."
                />

            </div>
            {/* Image on Left */}
            <InfoSection
                title="Cottages"
                description="Our spacious cottages are designed to offer tranquillity and comfort while keeping you connected to nature. Each cottage features a private courtyard, warm interiors, and scenic views — perfect for families, couples, or anyone seeking a peaceful escape in the wilderness."
                buttonText="Learn More"
                imageSrc={Img}
            />

            {/* Image on right */}
            <InfoSection
                title="Family Suite with Private Pool"
                description="The exclusive family suite is a premium accommodation option ideal for groups and large families. Equipped with a private pool, generous living spaces, and complete privacy, it can comfortably host up to six adults for a luxurious yet nature-immersed stay."
                buttonText="Learn More"
                imageSrc={BannerImg}
                imageOnRight
            />

            {/* Image on Left */}
            <InfoSection
                title="Safari Tents"
                description="For those looking to truly experience the wild, our safari tents offer an enchanting stay. Each tent includes a private deck, comfortable bedding, and a rustic ambience, bringing you closer to the sights and sounds of Sariska’s natural beauty."
                buttonText="Learn More"
                imageSrc={Img}
            />

            {/* Image on right */}
            <InfoSection
                title="Facilities & Amenities"
                description="From a refreshing swimming pool and recreational spaces to guided nature walks and starlit dinners, Sariska Tiger Lodge offers a range of facilities designed to elevate your stay. Enjoy warm hospitality, homely comforts, and seamless experiences throughout your visit."
                buttonText="Learn More"
                imageSrc={Img2}
                imageOnRight
            />


        </section>
    )
}

export default Accommodation