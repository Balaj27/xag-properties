/** Shared company identity and contact information. */
export const brand = {
  name: "XAG Properties",
  region: "Houston & Southeast Texas",
  email: "Info@xagproperties.com",
  phone: "(346) 843-1281",
  phoneHref: "tel:+13468431281",
  address: {
    street: "6115 FM 359",
    locality: "Richmond, TX 77406",
    mapsUrl: "https://maps.app.goo.gl/McJEMPE5R9RtP4uP8",
  },
  socials: [
    {
      name: "Instagram",
      url: "https://www.instagram.com/xag.group/",
      icon: "instagram",
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/company/xagproperties/",
      icon: "linkedin",
    },
    {
      name: "Facebook",
      url: "https://www.facebook.com/p/XAG-Group-61554324201100/",
      icon: "facebook",
    },
  ],
  logo: "/assets/brand/xag logo horizontal.png",
  icon: "/assets/brand/icon.png",
  socialImage: "/assets/brand/xag-properties-social-preview-v2.jpg",
  colors: {
    navy: "#1B1F4B",
    blue: "#405CC6",
    ice: "#C9D7F4",
    paper: "#F2F4F8",
  },
} as const;
