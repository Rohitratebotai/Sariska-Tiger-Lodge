import Banner from "../../components/CommonComponents/banner/Banner"
import BannerImg from '../../assets/property_images/img_4.jpeg'
import TitleDesBtn from "../../components/CommonComponents/TitleDesBtn.tsx/TitleDesBtn"
import InfoSection from "../../components/CommonComponents/ImageInfoSection/ImageInfoSection"
import Img from '../../assets/property_images/img_12.jpeg'
import Img2 from '../../assets/property_images/img_1.jpeg'
import Img3 from '../../assets/property_images/img_8.jpeg'
import Img1 from '../../assets/property_images/img_7.jpeg'

const Attractions = () => {
    return (
        <section className="flex flex-col gap-10 md:gap-20">
            <div>
                <Banner image={BannerImg} height="110vh" title="Attractions" />
            </div>

            <TitleDesBtn
                title="WHAT TO SEE AND DO AT SARISKA"
                description="Sariska Tiger Lodge is surrounded by some of the most captivating natural, historical, and wildlife attractions in Rajasthan. From jungle safaris and ancient temples to breathtaking viewpoints and serene lakes, every experience around Sariska brings you closer to its rich heritage and wilderness charm."
                primaryBtnText="Contact Us"
            />

            {/* Image on Left */}
            <InfoSection
                title="Sariska Tiger Reserve Safari"
                description="Experience the thrill of exploring Sariska Tiger Reserve, home to majestic Bengal tigers, leopards, hyenas, sambar deer, peacocks, and a wide variety of birds. A guided safari lets you witness the true beauty of Rajasthan’s wilderness up close."
                buttonText="Learn More"
                imageSrc={Img2}
            />

            {/* Image on Right */}
            <InfoSection
                title="Pandupol Hanuman Temple"
                description="Located deep inside the forest, this ancient temple is famous for its serene atmosphere, mythological significance, and stunning cliff views. The route leading to Pandupol offers scenic landscapes and frequent wildlife sightings."
                buttonText="Learn More"
                imageSrc={Img}
                imageOnRight
            />

            {/* Image on Left */}
            <InfoSection
                title="Siliserh Lake & Palace"
                description="A picturesque lake surrounded by hills, Siliserh is one of Sariska’s most peaceful attractions. Enjoy boating, photography, or simply relax by the water while soaking in the spectacular views of the historic Siliserh Palace."
                buttonText="Learn More"
                imageSrc={Img1}
            />

            {/* Image on Right */}
            <InfoSection
                title="Bhangarh Fort"
                description="Known as one of India’s most intriguing historical sites, Bhangarh Fort is a fascinating blend of architecture, legends, and heritage. Explore its ancient ruins and scenic surroundings—perfect for history lovers and adventure seekers."
                buttonText="Learn More"
                imageSrc={Img3}
                imageOnRight
            />
        </section>

    )
}

export default Attractions