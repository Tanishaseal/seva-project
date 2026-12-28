import { Photos } from "./Photos";
import styles from "./village.module.css";

export function VillageProgramme() {
  return (
    <article className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.row}>
          <div>
            <div className={styles.label}>
              <svg width="18" height="20" viewBox="0 0 20 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M18 9c0 5-8 13-8 13S2 14 2 9a8 8 0 1 1 16 0Z" />
                <circle cx="10" cy="9" r="2.8" />
              </svg>
              Purbagopalgunj Village, Khaikhali-Kultoli Sundarban
            </div>
            <h1>Seva Rural &amp; Village Development Program</h1>
            <p>Towards the end of 2018, our organization has undertaken a few developmental initiatives in the village – Purbagopalgunj Village, Khaikhali-Kultoli Sundarban, with the objective of improving living standards, promoting education and creating social awareness of the villagers with the inspiration and overall guidance of <strong>Dr. Chirantan Ghosh</strong>, our Patron.</p>
          </div>
          <Photos layout="cover" images={[
            ["families", "Children and their families gather outdoors in Purbagopalgunj"],
          ]} />
        </div>
      </section>

      <section className={styles.row}>
        <div className={styles.intro}>
          <header>
            <div className={styles.label}>Emergency relief</div>
            <h2>Supporting families through COVID-19 and Cyclone Amphan</h2>
          </header>
          <p>The above Initiative came to a stall at the onset of the pandemic “Covid19“ in 2020. Free ration and relief were distributed among <strong>65 famlies</strong>, covering around <strong>300 people</strong> in the interim period. At this stage, the devastating toll of the cyclone “Amphan” added fuel to fire. Additional support along with infrastructural backup, like supply of turpoline and emergency road repair to restore connectivity had to be undertaken on emergency basis in the village, all with the initiative and financial support of Dr. Ghosh.</p>
        </div>
        <Photos layout="gallery" images={[
          ["relief", "Families and volunteers with bags of relief supplies"],
          ["grain", "Sacks of grain ready for distribution"],
          ["packing", "Volunteers weighing onions and potatoes for ration bags"],
          ["rations", "Volunteers handing out food to village residents"],
        ]} />
      </section>

      <section className={styles.sage}>
        <div className={styles.row}>
          <div className={styles.intro}>
            <header>
              <div className={styles.label}>Agriculture &amp; livelihoods</div>
              <h2>The Integrated Farming System</h2>
            </header>
            <p>Subsequently, we introduced an Integrated Farming System, an agricultural support program to promote farmers&apos; financial independence. Under this initiative, farmers were organized into <strong>Six groups</strong> and provided with financial assistance through a Revolving Fund Model. The recovered capital was planned to, redistribute amongst other groups, creating opportunities for a wider section of the farmers. Despite some challenges in fund recovery and monitoring, the initiative has generated encouraging results and valuable experience for improving transparency and accountability. Currently we are going to create six new groups with Women of the village.</p>
          </div>
          <Photos layout="gallery" images={[
            ["saplings", "Villagers holding saplings and tools for planting"],
            ["farmers", "Five men standing beside a village pond"],
          ]} />
        </div>
      </section>

      <section className={styles.row}>
        <div>
          <div className={styles.label}>Education &amp; nutrition</div>
          <h2>A free primary school in the village</h2>
          <p>Recognizing, education as a key pillar of rural development, we initiated a free Education Centre – primary phase, for village children. With the financial support of <strong>Prof. Sukumar Ghosh</strong> (introduced to us by <strong>Dr. Chirantan Ghosh</strong>) the school has gradually developed from a small temporary structure into a well-organized permanent building. The school has been named “<strong>Kamala Bala Ghosh and Basanta Kumar Ghosh Seva Shikkhan Kendra</strong>” after the names of the mother and father of Prof Sukumar Ghosh. Many children have completed their studies here and got enrolled in distant secondary schools. With the financial support of <strong>Sri Debashish Chatterjee</strong>, again introduced to us by Dr. Ghosh, nutritious mid-day meals have now been introduced for the students.</p>
        </div>
        <Photos layout="classroom" images={[
          ["class", "Children studying together with books and slates in the temporary classroom"],
        ]} />
      </section>

      <section className={styles.cream}>
        <div className={styles.row}>
          <div className={styles.center}>
            <div className={styles.label}>Community life</div>
            <h2>Village infrastructure</h2>
          </div>
          <Photos layout="infrastructure" images={[
            ["rain", "Rainwater flowing from a rooftop collection system beside a storage tank"],
            ["digging", "A man digging beside concrete rings in the village"],
          ]} />
          <div className={styles.center}>
            <h2>Social welfare</h2>
            <p>Apart from the regular developmental activities, we also undertake annual social welfare initiatives by distributing New Clothes among village children, women and elderly men before Durga Puja along with a box of sweets.</p>
          </div>
          <Photos layout="gallery" images={[
            ["meals", "Children sharing a mid-day meal outdoors"],
            ["water", "Schoolchildren drinking water beside a storage tank"],
          ]} />
        </div>
      </section>

      <section className={styles.row}>
        <div className={styles.vision}>
          <div className={styles.label}>Our long-term vision</div>
          <h2>A self-reliant, sustainable model village</h2>
          <p>These collective efforts reflect our commitment to education, agricultural and infrastructural development, livelihood generation and social welfare, with the long-term vision of a self-reliant and sustainable Model Village.</p>
        </div>
        <Photos layout="gallery" images={[
          ["shelter", "Residents securing a tarpaulin over a thatched roof"],
          ["road", "A woman walking along a village road reinforced with broken bricks"],
        ]} />
      </section>
    </article>
  );
}
