export interface Property {
  slug: string;
  title: string;
  location: string;
  price: string;
  beds: string;
  baths: string;
  area: string;
  status: string;
  image: { src: string; srcSet: string; alt: string };
}

export const properties: Record<string, Property> = {
  "327-south-48th-lane": {
    slug: "327-south-48th-lane",
    title: "327 South 48th Lane",
    location: "Canyon Ride, NY 10476",
    price: "$945,000",
    beds: "3 BD",
    baths: "2.5 BA",
    area: "1,920 Sqft",
    status: "For Sale",
    image: {
      src: "/assets/4a41118cc70d7678.webp",
      srcSet:
        "/assets/9c7fa708aea54f40.webp 512w,/assets/854ff19519fb4562.webp 1024w,/assets/caa725b82f279ebe.webp 2048w,/assets/4a41118cc70d7678.webp 2560w",
      alt: "327 South 48th Lane",
    },
  },
  "205-west-86th-street": {
    slug: "205-west-86th-street",
    title: "205 West 86th Street",
    location: "Upper North Side, NY 10028",
    price: "$1,095,000",
    beds: "4 BD",
    baths: "2.5 BA",
    area: "2,540 Sqft",
    status: "For Sale",
    image: {
      src: "/assets/173bee2b0a1614bb.webp",
      srcSet:
        "/assets/bebedfec9cd2aab9.webp 512w,/assets/47527cdc9f3d72bb.webp 1024w,/assets/718909fa1a9e87ce.webp 2048w,/assets/173bee2b0a1614bb.webp 2560w",
      alt: "205 West 86th Street",
    },
  },
  "47-bedford-avenue": {
    slug: "47-bedford-avenue",
    title: "47 Bedford Avenue",
    location: "Heritage Arch District, NY 11244",
    price: "$1,375,000",
    beds: "4 BD",
    baths: "2 BA",
    area: "2,350 Sqft",
    status: "For Sale",
    image: {
      src: "/assets/ab2688c15ff87e14.webp",
      srcSet:
        "/assets/0d1f9ea3d0b9d50d.webp 512w,/assets/87e513bb4ff6c562.webp 1024w,/assets/bb88cab91eaa2da5.webp 2048w,/assets/ab2688c15ff87e14.webp 2560w",
      alt: "47 Bedford Avenue",
    },
  },
  "15-central-park-west": {
    slug: "15-central-park-west",
    title: "15 Central Park West",
    location: "Willow Park, NY 10267",
    price: "$1,295,000",
    beds: "3 BD",
    baths: "2 BA",
    area: "1,940 Sqft",
    status: "For Sale",
    image: {
      src: "/assets/34a8296b38457bf3.webp",
      srcSet:
        "/assets/21d51ec107fe8a4b.webp 512w,/assets/1c65ebd9a47930a2.webp 1024w,/assets/dcc86f2bc167271d.webp 2048w,/assets/34a8296b38457bf3.webp 2560w",
      alt: "15 Central Park West",
    },
  },
  "89-perry-street": {
    slug: "89-perry-street",
    title: "89 Perry Street",
    location: "Heritage Arch District, NY 11244",
    price: "$949,000",
    beds: "3 BD",
    baths: "2 BA",
    area: "1,850 Sqft",
    status: "For Sale",
    image: {
      src: "/assets/376725f6f467a26c.webp",
      srcSet:
        "/assets/49c5549c60d183d4.webp 512w,/assets/dd4691f7a12d5f4c.webp 1024w,/assets/3c260c56a5bc8992.webp 2048w,/assets/376725f6f467a26c.webp 2560w",
      alt: "89 Perry Street",
    },
  },
  "240-east-74th-street": {
    slug: "240-east-74th-street",
    title: "240 East 74th Street",
    location: "Whitestone, NY 10044",
    price: "$1,199,000",
    beds: "3 BD",
    baths: "2 BA",
    area: "980 Sqft",
    status: "For Sale",
    image: {
      src: "/assets/6999797bcbe26172.webp",
      srcSet:
        "/assets/43d5755c52688419.webp 512w,/assets/f22c03cec11509ac.webp 1024w,/assets/e3fca282b542c47a.webp 2048w,/assets/6999797bcbe26172.webp 2560w",
      alt: "240 East 74th Street",
    },
  },
  "12-wall-street": {
    slug: "12-wall-street",
    title: "12 Wall Street",
    location: "Upper North Side, NY 10028",
    price: "$1,525,000",
    beds: "3 BD",
    baths: "2 BA",
    area: "2,400 Sqft",
    status: "For Sale",
    image: {
      src: "/assets/4b30776e9e3da182.webp",
      srcSet:
        "/assets/15074e24cd9e837c.webp 512w,/assets/5a676e171a594072.webp 1024w,/assets/41e73459eb1d5963.webp 2048w,/assets/4b30776e9e3da182.webp 2560w",
      alt: "12 Wall Street",
    },
  },
  "410-west-23rd-street": {
    slug: "410-west-23rd-street",
    title: "410 West 23rd Street",
    location: "Whitestone, NY 10044",
    price: "$1,599,000",
    beds: "4 BD",
    baths: "2.5 BA",
    area: "2,100 Sqft",
    status: "For Sale",
    image: {
      src: "/assets/88de01a7fbfac8b7.webp",
      srcSet:
        "/assets/5c731ab889bf8c58.webp 512w,/assets/a37ab19a8c3c3f0d.webp 1024w,/assets/c28434673d4e3e7e.webp 2048w,/assets/88de01a7fbfac8b7.webp 2560w",
      alt: "410 West 23rd Street",
    },
  },
  "501-west-110th-street": {
    slug: "501-west-110th-street",
    title: "501 West 110th Street",
    location: "Canyon Ride, NY 10476",
    price: "$1,749,000",
    beds: "2 BD",
    baths: "2 BA",
    area: "520 Sqft",
    status: "For Sale",
    image: {
      src: "/assets/25d46eac984644d6.webp",
      srcSet:
        "/assets/7b26b60e91b39109.webp 512w,/assets/e90a29b047596701.webp 1024w,/assets/2a5bf17f6a47c801.webp 2048w,/assets/25d46eac984644d6.webp 2560w",
      alt: "501 West 110th Street",
    },
  },
  "28-greenwich-street": {
    slug: "28-greenwich-street",
    title: "28 Greenwich Street",
    location: "Heritage Arch District, NY 11244",
    price: "$1,825,000",
    beds: "4 BD",
    baths: "3 BA",
    area: "2,560 Sqft",
    status: "For Sale",
    image: {
      src: "/assets/0f71528b95fdb71f.webp",
      srcSet:
        "/assets/a335bd927732d03b.webp 512w,/assets/3851b7a9880e30c0.webp 1024w,/assets/125caf28256ae41c.webp 2048w,/assets/0f71528b95fdb71f.webp 2560w",
      alt: "28 Greenwich Street",
    },
  },
};
