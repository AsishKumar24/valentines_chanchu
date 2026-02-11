/**
 * Memory Lane Timeline Data
 * 
 * ADD YOUR MEMORIES HERE!
 * Just copy the template and fill in your details.
 * The timeline will automatically adjust based on the number of entries.
 */

export interface Memory {
  date: string;        // Display date (e.g., "Nov 15, 2023")
  photoIndex: number;  // Photo file number (1-36)
  title: string;       // Short title for the memory
  trivia: string;      // Memory/trivia text shown on card back
}

export const memories: Memory[] = [
  // EXAMPLE MEMORIES - Replace with your own!
  {
    date: "Nov 15, 2023",
    photoIndex: 1,
    title: "We Clicked ❤️",
    trivia: "The day we clicked and everything changed. You smiled, and I knew. 💕"
  },
  {
    date: "Dec 25, 2023",
    photoIndex: 5,
    title: "First Christmas 🎄",
    trivia: "Our first Christmas together. The best gift was you. 🎁"
  },
  {
    date: "Feb 14, 2024",
    photoIndex: 10,
    title: "Valentine's Day 💝",
    trivia: "You made this day perfect. Every moment with you is magical. ✨"
  },
  {
    date: "Mar 20, 2024",
    photoIndex: 15,
    title: "Spring Together 🌸",
    trivia: "Walking through the cherry blossoms, hand in hand. Spring never felt so warm. 🌷"
  },
  {
    date: "May 5, 2024",
    photoIndex: 20,
    title: "Adventure Time 🗺️",
    trivia: "Our first road trip! Getting lost was the best part because I was with you. 🚗"
  },
  {
    date: "Jul 10, 2024",
    photoIndex: 25,
    title: "Summer Nights 🌙",
    trivia: "Stargazing on the beach. You pointed out constellations, I just stared at you. ⭐"
  },
  {
    date: "Aug 15, 2024",
    photoIndex: 28,
    title: "Concert Magic 🎵",
    trivia: "Dancing in the rain at that music festival. Our favorite song playing, pure magic! 🎸"
  },
  {
    date: "Sep 1, 2024",
    photoIndex: 30,
    title: "Cooking Disaster 👨‍🍳",
    trivia: "We tried to cook pasta and burned everything. Ended up ordering pizza and laughing! 🍕"
  },
  {
    date: "Oct 10, 2024",
    photoIndex: 32,
    title: "Halloween Fun 🎃",
    trivia: "Our matching costumes were the best! You made even trick-or-treating romantic. 🍬"
  },
  {
    date: "Oct 31, 2024",
    photoIndex: 33,
    title: "Cozy Autumn 🍂",
    trivia: "Wrapped in blankets, hot cocoa, old movies. Perfect lazy Sunday with you. ☕"
  },
  {
    date: "Nov 20, 2024",
    photoIndex: 34,
    title: "First Snow ❄️",
    trivia: "Making snow angels and having snowball fights. You hit me right in the face! ⛄"
  },
  {
    date: "Dec 1, 2024",
    photoIndex: 35,
    title: "Holiday Lights 🎄",
    trivia: "Walking through the Christmas market. The lights in your eyes outshone them all. ✨"
  },
  {
    date: "Dec 24, 2024",
    photoIndex: 36,
    title: "Christmas Eve 🎅",
    trivia: "Building gingerbread houses and failing miserably. But we had so much fun! 🏠"
  },
  {
    date: "Dec 31, 2024",
    photoIndex: 8,
    title: "New Year's Kiss 🎆",
    trivia: "Countdown to midnight. The fireworks were beautiful, but your kiss was better. 💋"
  },
  {
    date: "Jan 14, 2025",
    photoIndex: 11,
    title: "Winter Getaway 🏔️",
    trivia: "That cabin in the mountains. Fireplace, board games, just us two. Heaven. 🔥"
  },
  {
    date: "Jan 28, 2025",
    photoIndex: 13,
    title: "Movie Marathon 🎬",
    trivia: "Eight movies in one day! You fell asleep on my shoulder during the fifth one. 😴"
  },
  {
    date: "Feb 10, 2025",
    photoIndex: 17,
    title: "This Moment 💕",
    trivia: "Right now, creating this memory lane for you. Can't wait to add more memories! 🌟"
  },
  
  // ADD MORE MEMORIES BELOW:
  // {
  //   date: "Your Date",
  //   photoIndex: 15,  // Use any number from 1-36
  //   title: "Memory Title",
  //   trivia: "Your special memory here..."
  // },
];
