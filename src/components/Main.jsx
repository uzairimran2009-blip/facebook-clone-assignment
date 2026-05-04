import React from "react"; 
import "./layout.css";
import UserCard from "./card";       
import profile_picture from "../assets/main/profile-picture.png";
import Three_Dots from "../assets/main/Vector (1).png";
import Cross from "../assets/main/Vector.png";
import Earth from "../assets/main/earth-icon.jpg";
import Like from "../assets/main/like-380-16.png";
import Message from "../assets/main/message-63-16.png";
import Share from "../assets/main/share-44-16.png";
import post_img_1 from "../assets/main/imgi_7_686948685_122099904890358076_6341696142549551897_n.png";
import post_img_2 from "../assets/main/imgi_3_663365598_122122181769155730_4433346375605622686_n.png";
import post_img_3 from "../assets/main/imgi_3_679541520_122108539856844968_3423708861782449015_n.png";
import post_img_4 from "../assets/main/imgi_8_659029675_1346227260860072_1187952456200137287_n.png";
import post_img_5 from "../assets/main/imgi_13_670913995_841239768996522_7248099702127513358_n.png";
import post_img_6 from "../assets/main/imgi_30_678303498_122184324020781475_1025458227115118008_n.png";
import post_img_7 from "../assets/main/imgi_33_683775965_1576963541103436_1362986384762937002_n.png";
import post_img_8 from "../assets/main/imgi_5_682362644_26461923456800296_352648128585939323_n.png";
import post_img_9 from "../assets/main/imgi_8_686053999_122113126305268386_4031702595794139982_n.png";
import post_img_10 from "../assets/main/imgi_13_679739989_122265281840083687_5376813368343527037_n.png";

const Main = () => {
  return (
    <main>
      <div className="main-center-stories">
        <h5>Stories</h5>
        <p>See All</p>
      </div>
      <div className="main-center-card-container">
        <div className="main-center-card">
          <div className="main-center-card-img">
            <img src="facebook images/main/Story my.png" alt="Story my" />
          </div>
        </div>
        <div className="main-center-card">
          <div className="main-center-card-img">
            <img src="facebook images/main/Story (3).png" alt="Story (3)" />
          </div>
        </div>
        <div className="main-center-card">
          <div className="main-center-card-img">
            <img src="facebook images/main/Story (1).png" alt="Story (1)" />
          </div>
        </div>
        <div className="main-center-card">
          <div className="main-center-card-img">
            <img src="facebook images/main/Story (4).png" alt="Story (4)" />
          </div>
        </div>
        <div className="main-center-card">
          <div className="main-center-card-img">
            <img src="facebook images/main/Story (2).png" alt="Story (2)" />
          </div>
        </div>
      </div>
      <div className="sec2">
        <div className="sec2-top">
          <img
            src="facebook images/main/5457b631-5dfc-4a6e-846e-d42ced01c0f6.png"
            alt="5457b631-5dfc-4a6e-846e-d42ced01c0f6"
          />
          <input type="text" placeholder="What’s on your mind, Uzair?" />
        </div>
        <div className="sec2-bottom">
          <div className="sec2-bottom-sec">
            <img
              src="facebook images/main/imgi_39_f0XMdTi7eQy.png"
              alt="imgi_39_f0XMdTi7eQy"
            />
            <p>Live Video</p>
          </div>
          <div className="sec2-bottom-sec">
            <img
              src="facebook images/main/imgi_40_8_VnccIZfRa.png"
              alt="imgi_40_8_VnccIZfRa"
            />
            <p>Photo/video</p>
          </div>
          <div className="sec2-bottom-sec">
            <img
              src="facebook images/main/Screenshot 2024-05-01 at 10.57 1.png"
              alt="Screenshot 2024-05-01 at 10.57 1"
            />
            <p>Feeling/activity</p>
          </div>
        </div>
      </div>
      <UserCard
        postIcon={profile_picture}
        titleName="Daily Jobs in Pakistan"
        delayTime="22 April at 20:52"
        earthIcon={Earth}
        threeDotsIcon={Three_Dots}
        crossIcon={Cross}
        description="From the Department of Education for the less educated Vacancy announcement for watchman. Apply... See more"
        postImg={post_img_1}
        likeIcon={Like}
        likeNumber="535"
        messageIcon={Message}
        messageNumber="193"
        shareIcon={Share}
        shareNumber="24"
      />
      <UserCard
        postIcon={profile_picture}
        titleName="JOB Bank PAKISTAN"
        delayTime="Career Access Pakistan. 8 April at 16:26"
        earthIcon={Earth}
        threeDotsIcon={Three_Dots}
        crossIcon={Cross}
        description="Meezan Bank has announced the vacancies of Assistant Relationship Manager Educational Qualification: Bachelors degree in business, accounting or finance... See more"
        postImg={post_img_2}
        likeIcon={Like}
        likeNumber="59"
        messageIcon={Message}
        messageNumber="1"
        shareIcon={Share}
        shareNumber="6"
      />
      <UserCard
        postIcon={profile_picture}
        titleName="Free Job And Nokri is in Karachi."
        delayTime="25 April at 12:41"
        earthIcon={Earth}
        threeDotsIcon={Three_Dots}
        crossIcon={Cross}
        description="Join Alkhidmat Community Services and become part of a team that serves humanity with dedication and purpose... See more"
        postImg={post_img_3}
        likeIcon={Like}
        likeNumber="1"
        messageIcon={Message}
        messageNumber="1"
        shareIcon={Share}
        shareNumber="5"
      />
      <UserCard
        postIcon={profile_picture}
        titleName="Medical Job Opportunities - Pakistan"
        delayTime="Medical Updates. 1 April at 21:26"
        earthIcon={Earth}
        threeDotsIcon={Three_Dots}
        crossIcon={Cross}
        description="Job Opportunities – Zainab Panjwani Memorial Hospital, Numaish, Karachi."
        postImg={post_img_4}
        likeIcon={Like}
        likeNumber="31"
        messageIcon={Message}
        messageNumber="1"
        shareIcon={Share}
        shareNumber="1"
      />
      <UserCard
        postIcon={profile_picture}
        titleName="karachi job official"
        delayTime="Huzaifa Khan."
        earthIcon={Earth}
        threeDotsIcon={Three_Dots}
        crossIcon={Cross}
        description="Looking for aggressive Field Managers & Staff. Heavy commission. Fast growth. DM or WhatsApp to apply!"
        postImg={post_img_5}
        likeIcon={Like}
        likeNumber="1"
        messageIcon={Message}
        messageNumber="3"
        shareIcon={Share}
        shareNumber=""
      />
      <UserCard
        postIcon={profile_picture}
        titleName="Job Seekers in Karachi"
        delayTime="Daily Job Quest. 24 April at 11:15"
        earthIcon={Earth}
        threeDotsIcon={Three_Dots}
        crossIcon={Cross}
        description=" **Attock Petroleum میں زبردست نوکریوں کا اعلان 2026! !**-- in Attock City... See more"
        postImg={post_img_6}
        likeIcon={Like}
        likeNumber="1"
        messageIcon={Message}
        messageNumber=""
        shareIcon={Share}
        shareNumber=""
      />
      <UserCard
        postIcon={profile_picture}
        titleName="Job Opportunities In Pakistan"
        delayTime="PK JOBs Portal. 29 April at 23:01"
        earthIcon={Earth}
        threeDotsIcon={Three_Dots}
        crossIcon={Cross}
        description="*CM IT Internship Program 2026*... See more"
        postImg={post_img_7}
        likeIcon={Like}
        likeNumber="4"
        messageIcon={Message}
        messageNumber=""
        shareIcon={Share}
        shareNumber="1"
      />
      <UserCard
        postIcon={profile_picture}
        titleName="UBL Bank JOB"
        delayTime="Khuhro Qadeer. Yesterday at 18:26"
        earthIcon={Earth}
        threeDotsIcon={Three_Dots}
        crossIcon={Cross}
        description="Karachi Based Job"
        postImg={post_img_8}
        likeIcon={Like}
        likeNumber="6"
        messageIcon={Message}
        messageNumber="2"
        shareIcon={Share}
        shareNumber=""
      />
      <UserCard
        postIcon={profile_picture}
        titleName="job in karachi"
        delayTime="CareerSpark Updates. 1 May at 23:19"
        earthIcon={Earth}
        threeDotsIcon={Three_Dots}
        crossIcon={Cross}
        description="🚨 Hiring: Graphic Designer (On-Site) 🎨... See more"
        postImg={post_img_9}
        likeIcon={Like}
        likeNumber="2"
        messageIcon={Message}
        messageNumber=""
        shareIcon={Share}
        shareNumber=""
      />
      <UserCard
        postIcon={profile_picture}
        titleName="JOB Bank PAKISTAN"
        delayTime="URB Foundation. 24 April at 20:21"
        earthIcon={Earth}
        threeDotsIcon={Three_Dots}
        crossIcon={Cross}
        description="MCB Islamic Bank is hiring Cash Officers / Teller Services Officer in multiple Cities of Pakistan including Karachi, Lahore, Islamabad, Rawalpindi, Faisalabad, Multan,... See more"
        postImg={post_img_10}
        likeIcon={Like}
        likeNumber="1"
        messageIcon={Message}
        messageNumber=""
        shareIcon={Share}
        shareNumber=""
      />
    </main>
  );
};

export default Main;
