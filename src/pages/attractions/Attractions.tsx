import Banner from "../../components/CommonComponents/banner/Banner"
import BannerImg from '../../assets/image3.jpg'
import TitleDesBtn from "../../components/CommonComponents/TitleDesBtn.tsx/TitleDesBtn"
import InfoSection from "../../components/CommonComponents/ImageInfoSection/ImageInfoSection"
import Img from '../../assets/image3.jpg'
import Img2 from '../../assets/image2.jpg'

const Attractions = () => {
    return (
        <section className="flex flex-col gap-10 md:gap-20">
            <div>
                <Banner image={BannerImg} height="110vh" title='Attractions' />
            </div>

            <TitleDesBtn
                title="WHAT TO SEE AND DO AT SARISKA"
                description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Illum, consectetur eum rem ipsum vel suscipit porro cum, praesentium doloribus harum ipsam quod voluptatibus perspiciatis laboriosam dolorem vitae aliquid cupiditate impedit molestiae nobis nisi. Quia aspernatur assumenda natus, debitis aliquid dolores!"
                primaryBtnText="Contact Us"
            />

            {/* Image on Left */}
            <InfoSection
                title="Dining"
                description="Our safari lodge at Sariska aims at curating enriching experiences in the wild. Designed around guest preferences, these memorable experiences are supported by our dedicated teams."
                buttonText="Learn More"
                imageSrc={Img2}
            />
            {/* Image on right */}
            <InfoSection
                title="Dining"
                description="Our safari lodge at Sariska aims at curating enriching experiences in the wild. Designed around guest preferences, these memorable experiences are supported by our dedicated teams."
                buttonText="Learn More"
                imageSrc={Img}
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

export default Attractions