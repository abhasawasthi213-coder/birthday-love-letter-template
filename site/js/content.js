  /**
 * Birthday Love Letter Template — editable content
 *
 * Change the values below, save the file, and refresh the page.
 * Keep photo and music paths relative to site/index.html. User-provided text is
 * inserted with textContent by main.js; HTML in these strings is not interpreted.
 */
window.SITE_CONTENT = {
  pageTitle: "A Birthday Letter for Your Person",
  description: "A customizable floral birthday greeting, photo gallery, and heartfelt letter template.",

  occasion: "Happy Birthday",
  recipientName: "Narayaniii",
  heroEyebrow: "A little celebration, made with love",
  heroSubtitle: "A very very happy birthday to you Narayniii",

  galleryEyebrow: "A few favorite moments",
  galleryHeading: "Our little gallery",
  photos: [
    {
      src: "assets/placeholders/Screenshot_20261204-214201_Photos.png",
      alt: "Floral placeholder labeled Add photo 1",
      caption: "Our first date ❤️",
      date: "10th December 2025"
    },
    {
      src: "assets/placeholders/Screenshot_20261204-214226_Photos.png",
      alt: "Floral placeholder labeled Add photo 2",
      caption: "Photobooth ❤️💋",
      date: "5th June 2025"
    },
    {
      src: "assets/placeholders/Screenshot_20261204-214308_Photos.png",
      alt: "Floral placeholder labeled Add photo 3",
      caption: "Our 1st photo together",
      date: "5th December 2025"
    },
    {
      src: "assets/placeholders/Screenshot_20261204-214343_Photos.png",
      alt: "Floral placeholder labeled Add photo 4",
      caption: "That icecream date❤️",
      date: "15th May 2026"
    }
  ],

  letterDate: "December 5, 2025",
  salutation: "My dearest Narayani,",
  letterParagraphs: [
    "I will always love you and my Love for you will never get less ,it will only increase.Past year was very cruel for you but don't you worry this very will be great for both of us. I promise I'll make you the happiest girl in the world. You're the best thing that has ever happened to me.",
    "I hope you always forgive me when I sleep(pun intended)but I promise I'll never make you sad",
    "Please keep bullying me yaaaaawr ❤️🥰"
  ],
  signature: "With love, Abhass",
  footerText: "Made with all my love and joy for my babyyy",

  petals: {
    enabled: true,
    count: 24,
    colors: ["#ed9fb1", "#f5bdc9", "#df879d", "#f8d7de"]
  },
  confetti: {
    enabled: true,
    count: 90,
    colors: ["#bc6f83", "#d99856", "#f0b6c3", "#7f9b76", "#f4d7a7"]
  },

  // Music stays off until enabled and given a file. Only publish audio you are licensed to share.
  music: {
    enabled: false,
    file: "",
    title: "Your licensed song",
    delayedPlayback: {
      enabled: true,
      delayMs: 3000
    }
  }
};
