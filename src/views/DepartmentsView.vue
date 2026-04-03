<template>
  <div class="department-view">
    <div class="tital-department">
      <h1>DEPARTMENTS</h1>
      <h2>The Latest Therapeutic Technologies In The Field Of Dentistry</h2>
    </div>
    <div class="department">
      <div class="dashboard">
        <div class="sections">
          <div
            v-for="section in sections"
            :key="section.id"
            class="section"
            @click="loadDoctors(section.id)"
          >
            <img
              :src="section.image"
              alt="صورة القسم"
              style="
                width: 280px;
                height: 200px;
                margin: 25px;
                margin-bottom: 40px;
                border-radius: 15%;
                overflow: hidden;
                cursor: pointer;
                position: relative;
                box-shadow: 10px 10px 10px 10px rgb(0 0 0 / 20%);
                text-align: center;
                display: flex;
                flex-direction: column;
                align-items: center;
              "
            />
            <p
              style="
                font-size: 23px;
                text-shadow: 1px 1px 1px #000000;
                color: #12c6f3;
              "
            >
              {{ section.name }}
            </p>
          </div>
        </div>
      </div>

      <div class="doctorss" v-if="selectedSection !== null">
        <div v-for="doctor in filteredDoctors" :key="doctor.id" class="doctorr">
          <button
            @click="closePopup"
            style="
              top: 0;
              left: 0;
              margin: 2.5%;
              padding-bottom: 0;
              margin-left: 95%;
            "
          >
            <i class="fas fa-arrow-right"></i>
          </button>
          <img
            :src="doctor.image"
            alt="صورة الشرح"
            style="
              width: 400px;
              height: 300px;
              object-fit: cover;
              display: block;
              border-radius: 20px;
              margin-top: 40px;
              margin-left: 72%;
            "
          />
          <h1
            style="
              text-align: left;
              margin-left: 1%;
              margin-top: -25%;
              font-size: 50px;
              color: #12c6f3;
              text-shadow: 1px 1px 2px #000000;
            "
          >
            {{ doctor.name }}
          </h1>
          <p
            style="
              background-color: #12c6f3;
              color: white;
              text-align: left;
              margin-left: 1%;
              border-radius: 20px;
              width: 700px;
              height: 250px;
              font-size: 25px;
              padding: 30px;
            "
          >
            {{ doctor.description }}
          </p>
          <ul>
            <li
              v-for="sentence in doctor.tips.split('\n')"
              :key="sentence"
              style="
                margin-top: 10px;
                padding-top: 10px;
                font-size: 18px;
                text-shadow: 0px 0px 1px #000000;
                color: #7f7a7a;
                padding-left: 100px;
              "
            >
              {{ sentence }}
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
  <HeaderComponent />
  <FooterComponent />
</template>

<script>
import HeaderComponent from '@/components/HeaderComponent.vue';
import FooterComponent from '@/components/FooterComponent.vue';
export default {
  name: 'department-view',
  components: {
    HeaderComponent, 
    FooterComponent,
  },

  data() {
    return {
      searchQuery: '',
      selectedDoctor: null,
      bookingConfirmed: false,
      sections: [
        {
          id: 1,
          name: 'Extraction',
          image: require('@/assets/Extraction.png'),
        },
        {
          id: 2,
          name: 'Root Canals',
          image: require('@/assets/RootCanals.png'),
        },
        {
          id: 3,
          name: 'Dentures',
          image: require('@/assets/Dentures.png'),
        },
        {
          id: 4,
          name: 'Dental Root Implants',
          image: require('@/assets/DentalRootImplants.png'),
        },
        {
          id: 5,
          name: 'Restorations Fillings',
          image: require('@/assets/RestorationsFillings.png'),
        },
        {
          id: 6,
          name: 'Preventive',
          image: require('@/assets/Preventive.png'),
        },
        {
          id: 7,
          name: 'Cosmetic',
          image: require('@/assets/Cosmetic.png'),
        },
        {
          id: 8,
          name: 'Pediatric Dental',
          image: require('@/assets/vch.jpg'),
        },
        
      ],
      selectedSection: null,
      doctors: [
        {
          id: 101,
          name: 'Extraction',
          image: require('@/assets/Extraction.png'),
          sectionId: 1,
          description:
            'An extraction means to have a tooth removed, usually because of damage to the tooth, disease, or crowding. The most common tooth extractions are usually wisdom tooth extractions.',
          tips: `
          If you need an extraction, your Bright Smile Center dentist will first numb the area to ease any discomfort.
          After the extraction, yourBright Smile Center dentist will advise you on a post tooth extraction regimen to follow. In most cases a small amount of bleeding is normal.
           Your mouth will slowly fill in the bone where the tooth root was through the formation of a blood clot.
           Here are some tips to follow to make recovery easier: 
           - Avoid anything that might prevent normal healing.
           - Don’t smoke or rinse your mouth vigorously.
           - Avoid drinking through a straw for 24 hours.
           - Follow a diet given to you by your Bright Smile Center Dentist.`,
        },
        {
          id: 102,
          name: 'Root Canals',
          image: require('@/assets/RootCanals.png'),
          sectionId: 2,
          description:
            'Root canals, also called endodontic therapy, are common procedure, and the experience is similar to having a tooth filled.',
          tips: `
          Inside your tooth is a soft area known as the pulp, which contains important blood vessels, nerves and connective tissue. 
          Though the pulp normally provides a tooth with nutrients, at times it can become infected.
          When this occurs, the pulp decays and dies and a root canal becomes necessary. 
          During a root canal, your Bright Smile Center dentist first removes all of a tooth’s diseased pulp, and then cleans the area. 
          This is typically the most time-consuming part of the procedure, as your Bright Smile Center dentist needs to clean out every bit of material to make sure that no trace of infection or bacteria remains.
          The space where the pulp used to be is filled with a non-reactive and biocompatible material called gutta-percha, and topped with a temporary filling. 
          After a few weeks, your Bright Smile Center dentist removes the filling, checking again for any bacteria, and applies a permanent crown.`,
        },
        {
          id: 103,
          name: 'Dentures',
          image: require('@/assets/Dentures.png'),
          sectionId: 3,
          description:
            'Bright Smile Center offers three types of dentures (full, partial, and implant).',
          tips: ` 
          Full Dentures: Full dentures are complete sets of artificial teeth. They’re fully removable and are primarily held into place by suction.
          Partial Dentures: If you have some teeth remaining, partial dentures may be a good option. 
          Although partial dentures are attached to your natural teeth with nylon or metal clasps, they are also fully removable.
          Implant Dentures: Also known as overdentures, implant dentures are full dentures that are set into place by dental implants (small screws attached to your jawbone).
          Implant dentures remain stable in your mouth while also being fully removable.
          Denture Care From the Mayo Clinic:
          Remove and rinse dentures after eating. Run water over your dentures to remove food debris and other loose particles. 
          You may want to place a towel on the counter or in the sink or put some water in the sink so the dentures won’t break if you drop them.`,
        },
        {
          id: 104,
          name: 'Dental Root Implants',
          image: require('@/assets/DentalRootImplants.png'),
          sectionId: 4,
          description:
            'What is an implant? An implant, sometimes referred to as synthetic root, is a titanium cylinder structure placed into the upper or lower jawbone where a patient has lost a tooth or teeth.',
          tips: `
          An implant can either be used to support permanent teeth like crowns or bridges, or it can 
          support removable teeth commonly referred to as partial or full dentures.
          
          In permanent teeth restorations a single implant can be used to replace one missing tooth or multiple implants can be used to replace several teeth. For example, 
          if a patient were to fracture a tooth that cannot be fixed an implant can be placed into the space of the broken tooth, 
          then a crown (a synthetic tooth) can be screwed or cemented to the supporting implant structure.
          
          This crown will look, feel and function just as the natural tooth did. We can also place many implants and 
          even entire dentitions of teeth if someone has lost all of their teeth – see more information under implant dentures.`,
        },
        {
          id: 105,
          name: 'Restorations Fillings',
          image: require('@/assets/RestorationsFillings.png'),
          sectionId: 5,
          description:
            'Tooth Restorations or Dental Fillings are one of the most common procedures preformed by Bright Smile Center dentists — and one of the most important.',
          tips: `
          By removing a cavity and restoring your tooth surface loss with a composite material,
           we are saving that tooth, its root, and its nerves. If you forgo a filling,
           the cavity may grow so deep that or a root canal, crown, or tooth extraction is required.
           When filling a tooth, a Bright Smile Center dentist typically removes decayed matter by using a dental drill, 
           then shapes the space and fills it with a replacement material. 
           Though fillings are most commonly used to treat cavities, they may also help save teeth that are cracked or broken, 
           or are damaged by teeth grinding, nail biting and/or using your teeth as tools [for example a beer bottle 🙂 ].
         `,
        },
        {
          id: 106,
          name: 'Preventive',
          image: require('@/assets/Preventive.png'),
          sectionId: 6,
          description:
            'Everyone brushes their teeth three times a day right after you eat?! Bacteria from that food causes a biofilm called plaque.',
          tips: `
          If not removed from the teeth, plaque hardens into dental calculus (also called tartar). 
          Calculus builds up between teeth and between your teeth and gums, and can cause gums to become inflamed or infected. 
          Periodontal (Gum Disease) Treatment
          Bright Smile Center is committed to focusing on diagnosis and prevention of gum disease at its earliest point. 
          You will be screened for signs and symptoms of gum disease during visits to our offices. Once diagnosed, 
          treatment for gum disease can include non-surgical treatment in-office for earlier stages, and/or referral to a specialist when necessary.`,
        },
        {
          id: 107,
          name: 'Cosmetic',
          image: require('@/assets/Cosmetic.png'),
          sectionId: 7,
          description:
            'Bright Smile Center can brighten up that smile. Our services including whitening, veneers and crowns.Nothing gives you a more positive feeling then a white, bright smile. There are several whitening options available to help you achieve the whitest smile possible.',
          tips: ` Veneers are ultra-thin shells of ceramic (porcelain) or a composite resin material, which are bonded to the front of teeth. 
          This procedure requires little or no anesthesia and may be the ideal choice for improving the appearance of the front teeth.
           Composite resin veneers can generally be done in a single appointment. 
           After a small amount of preparation, your dentist will bond and sculpt composite filling material onto the teeth.
           Porcelain veneers are created in a dental laboratory from a mold that is taken after the teeth have been prepared. 
           A second appointment is required for placement of the porcelain veneers.
           Lumineers are a brand of porcelain veneers that require little to no removal of tooth structure. 
           They require 2-3 visits toBright Smile Center and are a great solution for stained, chipped, discolored, or misaligned teeth.`,
        },
        {
          id: 108,
          name: 'Pediatric Dental',
          image: require('@/assets/vch.jpg'),
          sectionId: 8,
          description:
            'Dedicated to caring for the health and treatment of oral and dental diseases in children from birth until adolescence. This department focuses on providing comprehensive care for your children and takes care of their oral health from a very early age.',
          tips: `Important information for children's dental care:
         - The pediatric dentist provides specialized services that include examining and cleaning teeth, 
          treating cavities, and performing corrective procedures if necessary, such as dental fillings and braces.
         - The pediatric dentist handles children gently and uses appropriate communication techniques to make sure they feel comfortable. 
          In some cases, it may be necessary to use local anesthesia for children during medical procedures.
         - Prevention and routine care: It is recommended that your children be examined by the pediatric dentist regularly, 
         even if they do not have problems. Prevention is key to maintaining healthy teeth and gums.`,
        },
      ],
    };
  },
  computed: {
    filteredDoctors() {
      return this.doctors.filter(
        (doctor) => doctor.sectionId === this.selectedSection
      );
    },
  },
  methods: {
    loadDoctors(sectionId) {
      //  باسترجاع قائمة الأطباء للقسم المحدد
     
      this.selectedSection = sectionId;
    },
    closePopup() {
      
      this.selectedSection = null;
    },
  },
};
</script>
<style>
.dashboard {
  text-align: center;

  background-color: #ffff;
  margin-left: 50px;
}

.sections {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
}

.section {
  margin: 10px;
  cursor: pointer;
}

.doctorss {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  background-color: white;
  position: absolute; 
  top: 0; 
  left: 0; 
  right: 0; 
  bottom: 0; 
  z-index: 1; 
  width: 100%; 
  height: 130%; 
}

.doctorr {
  margin: 10px;
  cursor: pointer;
  margin-top: 50px;
}
</style>
