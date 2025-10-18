// src/data/creators.js
import pratik from "C:/Users/Manish Jha/OneDrive/Desktop/webpage tester/creator-app/src/assets/images/pratik.jpg";
import savinder from "C:/Users/Manish Jha/OneDrive/Desktop/webpage tester/creator-app/src/assets/images/savinder.jpg";
import akshay from "C:/Users/Manish Jha/OneDrive/Desktop/webpage tester/creator-app/src/assets/images/akshay.jpg";
import yuvraj from "C:/Users/Manish Jha/OneDrive/Desktop/webpage tester/creator-app/src/assets/images/yuvraj.jpg";


const creators = [
  {
    id: "c1",
    fullName: "Pratik Singh",
    profilePic: pratik,
    instaHandle: "travelwprateek",
    youtubeChannel: "Travel with Prateek",
    bio: "Lifestyle & travel creator focused on minimal, sustainable living and cinematic travel edits. Travelled over 45 countries",
    platforms: ["instagram", "youtube"],
    category: "Travel",
    followers: 236000,
    youtubeMostViewed: {
      title: "Travelling To TOKYO, JAPAN in 2024! (DID NOT EXPECT THIS 😳)",
      thumbnail: "https://img.youtube.com/vi/3A30UayLB9c/maxresdefault.jpg",
      url: "https://www.youtube.com/watch?v=3A30UayLB9c",
      views: 2440000
    }
  },
  {
    id: "c2",
    fullName: "Savinder Puri",
    profilePic: savinder,
    instaHandle: "savinderpuri",
    youtubeChannel: "Savinder Puri",
    bio: "a DevOps Evangelist, Spiritual Alchemist, Author, Speaker and Youtuber.",
    platforms: ["youtube"],
    category: "Tech", 
    followers: 76300,
    youtubeMostViewed: {
      title: "Do not DO THIS DevOps | DevOps Full Roadmap 2024 ( Free Resources )",
      thumbnail: "https://img.youtube.com/vi/a6d34f9c8bU/maxresdefault.jpg",
      url: "https://www.youtube.com/watch?v=a6d34f9c8bU",
      views: 283000
    }
  },
  {
    id: "c3",
    fullName: "Akshay Vinchurkar",
    profilePic: akshay,
    instaHandle: "No Instagram",
    youtubeChannel: "Akshay Vinchurkar",
    bio: "Digital artist & Lead Designer. I teach you various design software and empower you to create outstanding user experiences.",
    platforms: ["youtube"],
    category: "Design", 
    followers: 3290,
    youtubeMostViewed: {
      title: "Framer in 1 hour: The Only Video You'll Ever Need!, Hindi",
      thumbnail: "https://img.youtube.com/vi/36nIO27NmCo/maxresdefault.jpg",
      url: "https://www.youtube.com/watch?v=36nIO27NmCo",
      views: 25000,

    }
  },
  {
    id: "c4",
    fullName: "YUVRAJ SINGH",
    profilePic:  yuvraj,
    instaHandle: "yuvrajsinghfit",
    youtubeChannel: "YUVRAJ SINGH FITNESS",
    bio: "Fitness coach sharing short, effective workouts and nutrition tips for busy people.",
    platforms: ["instagram", "youtube"],
    category: "Fitness",
    followers: 22600,
    youtubeMostViewed: {
      title: "3000₹ में 180g Protein MONTHLY Diet Plan | LOW BUDGET full day of eating",
      thumbnail: "https://img.youtube.com/vi/1fjnoH8of7w/maxresdefault.jpg",
      url: "https://www.youtube.com/watch?v=1fjnoH8of7w",
      views: 356000
    }
  }
];

export default creators;
