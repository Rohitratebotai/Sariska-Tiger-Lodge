import Banner from "../../components/CommonComponents/banner/Banner"
import BannerImg from '../../assets/image2.jpg'
import TitleDesBtn from "../../components/CommonComponents/TitleDesBtn.tsx/TitleDesBtn"
import InfoSection from "../../components/CommonComponents/ImageInfoSection/ImageInfoSection"
import Img from '../../assets/bannerImage.jpg'
import Img2 from '../../assets/image.jpg'


const Accommodation = () => {
    return (
        <section className="flex flex-col gap-14 md:gap-20">
            <div>
                <Banner title="Accommodation" image={BannerImg} />
            </div>
            <div>
                <TitleDesBtn
                    title="ACCOMMODATION "
                    description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim earum quis aperiam reprehenderit sint labore, minima consequatur pariatur. Praesentium, incidunt."
                />
            </div>
            {/* Image on Left */}
            <InfoSection
                title="Dining"
                description="Our safari lodge at Sariska aims at curating enriching experiences in the wild. Designed around guest preferences, these memorable experiences are supported by our dedicated teams."
                buttonText="Learn More"
                imageSrc={Img}
            />
            {/* Image on right */}
            <InfoSection
                title="Dining"
                description="Our safari lodge at Sariska aims at curating enriching experiences in the wild. Designed around guest preferences, these memorable experiences are supported by our dedicated teams."
                buttonText="Learn More"
                imageSrc={BannerImg}
                imageOnRight
            />
            {/* Image on Left */}
            <InfoSection
                title="Dining"
                description="Our safari lodge at Sariska aims at curating enriching experiences in the wild. Designed around guest preferences, these memorable experiences are supported by our dedicated teams."
                buttonText="Learn More"
                imageSrc={Img}
            />
            {/* Image on right */}
            <InfoSection
                title="Dining"
                description="Our safari lodge at Sariska aims at curating enriching experiences in the wild. Designed around guest preferences, these memorable experiences are supported by our dedicated teams."
                buttonText="Learn More"
                imageSrc={Img2}
                imageOnRight
            />

        </section>
    )
}

export default Accommodation