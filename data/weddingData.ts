export interface CommentItem {
  id: string;
  fullname: string;
  timestamp: string;
  content: string;
}

export const WEDDING_DATA = {
  groom: {
    name: "Thế Quyền",
    father: "Phạm Văn Lành",
    mother: "Nguyễn Thị Na",
    photo1:
      "https://media.cocohappii.com/thumbnails/ab16f1f9-2cbe-490a-853d-97a216a2c327/14acba16-8099-4796-8638-b00a89478d69.jpg",
    photo2:
      "https://media.cocohappii.com/thumbnails/ab16f1f9-2cbe-490a-853d-97a216a2c327/87843be2-9745-41bd-bb70-6f54a91de81b.jpg",
  },
  bride: {
    name: "Thu Hà",
    father: "Phạm Đức Độ",
    mother: "Vũ Thị Thoa",
    photo1:
      "https://media.cocohappii.com/thumbnails/ab16f1f9-2cbe-490a-853d-97a216a2c327/c23edcf7-9a6d-4449-baca-50b9723d41da.jpg",
    photo2:
      "https://media.cocohappii.com/thumbnails/ab16f1f9-2cbe-490a-853d-97a216a2c327/8300e502-79ee-4baa-93c9-53a54f0eec7c.jpg",
  },
  hero: {
    eyebrow: "We're getting married!",
    dateDisplay: "21.02.2027",
    targetIso: "2027-02-21T11:00:00+07:00",
    bgImage:
      "https://media.cocohappii.com/optimized/ab16f1f9-2cbe-490a-853d-97a216a2c327/a8450b93-bf97-40b3-8986-bd78c0dbdef6.jpg",
  },
  logo: "/logo-qh.svg",
  envelopePhotos: [
    "https://media.cocohappii.com/thumbnails/ab16f1f9-2cbe-490a-853d-97a216a2c327/91b4bddb-4afb-416c-8182-d39511e96149.jpg",
    "https://media.cocohappii.com/thumbnails/ab16f1f9-2cbe-490a-853d-97a216a2c327/46583857-289d-42ad-8f1d-1ba9621be6be.jpg",
  ],
  saveTheDateBg:
    "https://media.cocohappii.com/optimized/ab16f1f9-2cbe-490a-853d-97a216a2c327/f4a7ddf1-a3d4-40d6-baf1-d78d47906417.jpg",
  events: [
    {
      id: "bride-party",
      title: "Nhà gái",
      reception: {
        label: "Tiệc cưới",
        timeWeekday: "17:00 - Thứ Bảy",
        date: "20.02.2027",
        lunarDate: "(Tức ngày 15 tháng 01 năm Đinh Mùi)",
      },
      ceremony: {
        label: "Lễ thành hôn",
        timeWeekday: "10:30 - Chủ Nhật",
        date: "21.02.2027",
        lunarDate: "(Tức ngày 16 tháng 01 năm Đinh Mùi)",
      },
      venuePrefix: "Trung tâm tiệc cưới",
      venueScript: "Royal Palace",
      venueSuffix: "",
      address: "98 Đ. Phan Văn Hớn, Đông Hưng Thuận, TP. HCM",
      mapUrl: "https://maps.app.goo.gl/Vzf5JSUkv1TSmFfn8",
    },
    {
      id: "groom-party",
      title: "Nhà trai",
      reception: {
        label: "Tiệc cưới",
        timeWeekday: "17:00 - Thứ Bảy",
        date: "20.02.2027",
        lunarDate: "(Tức ngày 15 tháng 01 năm Đinh Mùi)",
      },
      ceremony: {
        label: "Lễ thành hôn",
        timeWeekday: "11:00 - Chủ Nhật",
        date: "21.02.2027",
        lunarDate: "(Tức ngày 16 tháng 01 năm Đinh Mùi)",
      },
      venuePrefix: "",
      venueScript: "AQua Jardin",
      venueSuffix: "Trung tâm yến tiệc và hội nghị",
      address: "307 Nơ Trang Long, Phường Bình Lợi Trung, TP. Hồ Chí Minh",
      mapUrl: "https://maps.app.goo.gl/YCuU6ZKFMU7VdMx86",
    },
  ],
  filmPhotos: [
    "https://media.cocohappii.com/thumbnails/ab16f1f9-2cbe-490a-853d-97a216a2c327/91b4bddb-4afb-416c-8182-d39511e96149.jpg",
    "https://media.cocohappii.com/thumbnails/ab16f1f9-2cbe-490a-853d-97a216a2c327/e6999605-c8c5-4bee-89ce-81eafdf59469.jpg",
    "https://media.cocohappii.com/thumbnails/ab16f1f9-2cbe-490a-853d-97a216a2c327/b4c22cdb-6656-4495-bf56-812e64ab8a17.jpg",
    "https://media.cocohappii.com/thumbnails/ab16f1f9-2cbe-490a-853d-97a216a2c327/520319d1-38e1-4272-a0b9-b96a3970b514.jpg",
    "https://media.cocohappii.com/thumbnails/ab16f1f9-2cbe-490a-853d-97a216a2c327/46583857-289d-42ad-8f1d-1ba9621be6be.jpg",
  ],
  gallery: [
    "22c502aa-ac07-4dbc-b5ad-3ba386767e23.jpg",
    "11d8c7b1-b455-4495-a7d3-24ee796b9aa5.jpg",
    "e64b4edd-cf5a-4996-b566-84fe8b86a205.jpg",
    "59460357-c60e-4c3c-8d9a-d4a5246bf456.jpg",
    "76bdaac0-750a-4b7c-adfd-fd2918a713a9.jpg",
    "1a413411-f0c1-4163-bc61-a8e85e0fd401.jpg",
    "2646c443-12b5-47bf-bc89-c50983661b07.jpg",
    "a9c8203d-4b35-4e66-b7a1-879c85bc230d.jpg",
    "d3dc19a0-a157-491b-814a-93255155686d.jpg",
    "7cc1da3a-362d-40da-9583-f43292dc157b.jpg",
    "4783ef38-79cf-428b-8220-7fc2ac6ec23f.jpg",
    "8704f2e1-2b52-4a58-b161-3b283f09cf15.jpg",
    "c43c0acd-4238-44b1-8056-c08c8e6c79f9.jpg",
    "ee45a64e-a264-4724-896b-929bfa05f3c8.jpg",
    "e24e9431-e071-486a-be18-70c0adcd65fe.jpg",
    "641c78b0-699b-49d5-9a1d-b3b79f698670.jpg",
    "ded2fb18-8865-48c1-b11c-43a6a473612a.jpg",
    "33125911-a452-4910-a025-13285f371bda.jpg",
    "894e3511-fb58-4bb7-9330-c145bc2a4507.jpg",
    "ed09a1df-dee2-4af1-8cb0-36829366eb19.jpg",
  ].map((file) => ({
    thumb: `https://media.cocohappii.com/thumbnails/ab16f1f9-2cbe-490a-853d-97a216a2c327/${file}`,
    full: `https://media.cocohappii.com/optimized/ab16f1f9-2cbe-490a-853d-97a216a2c327/${file}`,
  })),
  dressCode: ["#6B0D13", "#9D1C24", "#C60D27", "#F8F8F8", "#E4D9C7", "#F7E6CA"],
  audioUrl:
    "https://media.cocohappii.com/songs/4f4c9cb4-f541-4ab8-82dd-1c6a2b1badee.mp3",
  giftQrs: [
    {
      header: "Chú rể Thế Quyền",
      qrImage:
        "https://media.cocohappii.com/qr_codes/7c38a3a5-257b-4b1e-8493-1e9a972f4da6_groom.png?t=639307698991040910",
    },
    {
      header: "Cô dâu Thu Hà",
      qrImage:
        "https://media.cocohappii.com/qr_codes/0fa15a1f-f8ea-4a03-a6c4-9e4cd456a349_bride.png?t=639311337992298660",
    },
  ],
  initialComments: [
    {
      id: "1",
      fullname: "Lag + ❤️",
      timestamp: "4/8/2026",
      content: "Chúc mừng em, mãi hạnh phúc nhennn bae 💞",
    },
    {
      id: "2",
      fullname: "Chị Ty",
      timestamp: "4/8/2026",
      content: "chúc em mãi hạnh phúc nhaaa❤️",
    },
    {
      id: "3",
      fullname: "Chị Na",
      timestamp: "4/8/2026",
      content:
        "Chúc em của toy trăm năm hạnh phúc sớm sinh quý tử nhá .Xin vía hạnh phúc của 2 em nhá 🥰🥰💙💙",
    },
    {
      id: "4",
      fullname: "Hiếu thứ tha",
      timestamp: "4/8/2026",
      content: "Chúc 2 bạn trăm năm hạnh phúc",
    },
  ] as CommentItem[],
};
