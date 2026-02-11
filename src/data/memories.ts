/**
 * Memory Lane Timeline Data
 * 
 * ADD YOUR MEMORIES HERE!
 * Just copy the template and fill in your details.
 * The timeline will automatically adjust based on the number of entries.
 */

export interface Memory {
  date: string;        
  photoIndex: number;  
  title: string;       
  trivia: string;      
}

export const memories: Memory[] = [
  // YOUR 7 MEMORIES - Edit the dates, titles, and trivia to match your photos!
  
  // 📸 PHOTO 1
  {
    date: "Mar 12, 2023",
    photoIndex: 1,
    title: "We met for the first time ❤️",
    trivia: "The day we met and everything changed. You smiled, and I knew. 💕"
  },
  
  // 📸 PHOTO 2
  {
    date: "May 19, 2024",
    photoIndex: 2,
    title: "First surprise 🎄",
    trivia: "Our first surprise for you. The best gift was you. 🎁"
  },
  
  // 📸 PHOTO 3
  {
    date: "June 26, 2024",
    photoIndex: 3,
    title: "First staycation 💝",
    trivia: "You made this day perfect. Every moment with you is magical. ✨"
  },
  
  // 📸 PHOTO 4
  {
    date: "Aug 29, 2024",
    photoIndex: 4,
    title: "First Movie Together 🎥",
    trivia: "Our first movie together. Getting lost in your eyes was the best part because I was with you. 🫂"
  },
  
  // 📸 PHOTO 5
  {
    date: "Dec 29, 2024",
    photoIndex: 5,
    title: "First Home Visit — Things Got Fast, Didn’t They? 🏡⚡",
    trivia: "We were trying to do *everything* faster — moving ahead without saying it out loud. If you know, you know. 😉"

  },
  
  // 📸 PHOTO 6
  {
    date: "May 20, 2025",
    photoIndex: 6,
    title: "First Date — Checked In, Checked the Vibe 😉",
    trivia: "Stayed at Ginger, ended up doing DNR at Boho… let’s just say the plan was simple — the night wasn’t. If you know, you know 😏"

  },
  
  // 📸 PHOTO 7
  {
    date: "Aug 18, 2025",
    photoIndex: 7,
    title: "Her Birthday — Low-Key, High-Nerve 😅🎂",
    trivia: "With siblings all around, we were low-key tensed the whole time… but somehow still laughed, watched together, and quietly enjoyed *her* day. Worth every nervous glance 🌟"
  },
  
  // 📸 PHOTO 8
  {
    date: "Jan 05, 2026",
    photoIndex: 8,
    title: "Her Turn — Home Visit, Family Edition 🏠💛",
    trivia: "She took her time with my mom, eased right into the house… and before we knew it, it felt less like a visit and more like quiet family time. Soft moments, no rush — just us. 😋"
  },
  
  // ADD MORE MEMORIES BELOW (remember to increment photoIndex and add corresponding photos):
  // {
  //   date: "Your Date",
  //   photoIndex: 15,  // Use any number from 1-36
  //   title: "Memory Title",
  //   trivia: "Your special memory here..."
  // },
];
