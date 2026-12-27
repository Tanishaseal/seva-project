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
              Purbagopalgunj, Sundarbans
            </div>
            <h1>Seva Rural &amp; Village Development Programme</h1>
            <p>In late 2018, we began working with families in Purbagopalgunj, a village in Kultoli Block in the Sundarbans. Our patron, <strong>Dr. Chirantan Ghosh</strong>, inspired and guided us as we set out to improve living standards, promote education and raise social awareness.</p>
          </div>
          <Photos layout="cover" images={[
            ["families", "Children and their families gather outdoors in Purbagopalgunj"],
          ]} />
        </div>
      </section>

      <section className={styles.row}>
        <div>
          <div className={styles.label}>Emergency relief</div>
          <h2>Supporting families through COVID-19 and Cyclone Amphan</h2>
          <p>When the pandemic brought our development work to a halt in 2020, we distributed free rations and relief supplies to <strong>65 families</strong>, reaching around <strong>300 people</strong>.</p>
          <p>Then Cyclone Amphan struck. Dr. Ghosh led and funded our emergency response. We supplied tarpaulins to protect homes and carried out urgent road repairs to reconnect the village.</p>
        </div>
        <Photos layout="relief" images={[
          ["relief", "Families and volunteers with bags of relief supplies"],
          ["grain", "Sacks of grain ready for distribution"],
          ["packing", "Volunteers weighing onions and potatoes for ration bags"],
          ["rations", "Volunteers handing out food to village residents"],
          ["shelter", "Residents securing a tarpaulin over a thatched roof"],
          ["road", "A woman walking along a village road reinforced with broken bricks"],
        ]} />
      </section>

      <section className={styles.sage}>
        <div className={styles.row}>
          <div>
            <div className={styles.label}>Agriculture &amp; livelihoods</div>
            <h2>The Integrated Farming System</h2>
            <p>We introduced the Integrated Farming System to help farmers become financially independent. We organised farmers into <strong>six groups</strong> and provided financial assistance through a revolving fund. The plan was to use repayments from each group to support more farmers.</p>
            <p>The early results were encouraging. Difficulties in tracking repayments and recovering funds also showed us where we could improve transparency and accountability.</p>
            <p>We are now planning six new groups for women in the village.</p>
          </div>
          <Photos layout="farming" images={[
            ["saplings", "Villagers holding saplings and tools for planting"],
            ["farmers", "Five men standing beside a village pond"],
          ]} />
        </div>
      </section>

      <section className={styles.row}>
        <div>
          <div className={styles.label}>Education &amp; nutrition</div>
          <h2>A free primary school in the village</h2>
          <p>Education is central to rural development. Our free education centre for village children began in a small, temporary structure. Dr. Chirantan Ghosh introduced us to <strong>Prof. Sukumar Ghosh</strong>, whose financial support helped the school move into a permanent building.</p>
          <p>We named the school <strong>Kamala Bala Ghosh and Basanta Kumar Ghosh Seva Shikkhan Kendra</strong> in honour of Prof. Ghosh’s parents. Many children have completed their primary studies here and gone on to secondary schools further away.</p>
          <p>Dr. Ghosh also introduced us to <strong>Sri Debashish Chatterjee</strong>. Thanks to his financial support, students now enjoy nutritious mid-day meals.</p>
        </div>
        <Photos layout="school" images={[
          ["class", "Children studying together with books and slates in the temporary classroom"],
          ["meals", "Children sharing a mid-day meal outdoors"],
          ["water", "Schoolchildren drinking water beside a storage tank"],
        ]} />
      </section>

      <section className={styles.cream}>
        <div className={styles.row}>
          <div>
            <div className={styles.label}>Community life</div>
            <h2>Village infrastructure and social welfare</h2>
            <p>Alongside our work on village roads and water storage, we celebrate Durga Puja with the community. Each year before the festival, we give new clothes and a box of sweets to children, women and elderly men in the village.</p>
          </div>
          <Photos layout="water" images={[
            ["rain", "Rainwater flowing from a rooftop collection system beside a storage tank"],
            ["digging", "A man digging beside concrete rings in the village"],
          ]} />
        </div>
      </section>

      <section className={styles.vision}>
        <div className={styles.label}>Our long-term vision</div>
        <h2>A self-reliant, sustainable model village</h2>
        <p>Our work in education, agriculture, infrastructure, livelihoods and social welfare brings us closer to this goal for Purbagopalgunj.</p>
      </section>
    </article>
  );
}
