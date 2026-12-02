import { CommentItem } from "./weddingData";

export const WEDDING_DATA_PINK = {
  hero: {
    shortName1: "Hà",
    shortName2: "Quyền",
    bgImage:
      "https://media.cocohappii.com/optimized/e042c227-0634-45d5-a46f-cbdbd7147a18/26d4cfcc-4fb4-4f8a-b910-f3b00c1a87e0.jpg",
  },
  intro: {
    titleLine1: "Quyết định bên nhau",
    titleLine2: "trọn đời.",
    subtitle: "Save the date",
    date: "21.02.2027",
    couplePhoto:
      "https://media.cocohappii.com/optimized/e042c227-0634-45d5-a46f-cbdbd7147a18/e52803c9-091e-4e58-8242-e0e941106749.jpg",
  },
  family: {
    groom: {
      father: "Phạm Văn Lành",
      mother: "Nguyễn Thị Na",
    },
    bride: {
      father: "Phạm Đức Độ",
      mother: "Vũ Thị Thoa",
    },
  },
  ceremony: {
    introTitle: "Thân mời tới dự lễ cưới thân mật\ncủa chúng tôi",
    name1: "Thu Hà",
    name2: "Thế Quyền",
    bridePhoto:
      "https://media.cocohappii.com/thumbnails/e042c227-0634-45d5-a46f-cbdbd7147a18/0a15d943-bf73-4c4c-821c-c7f5926448bd.jpg",
    groomPhoto:
      "https://media.cocohappii.com/thumbnails/e042c227-0634-45d5-a46f-cbdbd7147a18/4fc249e4-a27f-4beb-b360-71d6b346a366.jpg",
    events: [
      {
        id: "bride",
        sideLabel: "Nhà gái",
        reception: {
          titlePrefix: "Tiệc cưới được tổ chức",
          timeText: "17 giờ 00 phút",
          weekday: "Thứ Bảy",
          month: "THÁNG 02",
          day: "20",
          year: "NĂM 2027",
          lunarDate: "(Tức ngày 15 tháng 01 năm Đinh Mùi)",
        },
        ceremony: {
          titlePrefix: "Lễ thành hôn được tổ chức",
          timeText: "17 giờ 30 phút",
          weekday: "Chủ Nhật",
          month: "THÁNG 02",
          day: "21",
          year: "NĂM 2027",
          lunarDate: "(Tức ngày 16 tháng 01 năm Đinh Mùi)",
        },
        venue: "Tư gia nhà gái",
        address: "Số 282 Đà Nẵng, Ngô Quyền, Hải Phòng",
        mapUrl: "https://maps.app.goo.gl/CELYyVti8ktnG84q7",
      },
      {
        id: "groom",
        sideLabel: "Nhà trai",
        reception: {
          titlePrefix: "Tiệc cưới được tổ chức",
          timeText: "17 giờ 00 phút",
          weekday: "Thứ Bảy",
          month: "THÁNG 02",
          day: "20",
          year: "NĂM 2027",
          lunarDate: "(Tức ngày 15 tháng 01 năm Đinh Mùi)",
        },
        ceremony: {
          titlePrefix: "Lễ thành hôn được tổ chức",
          timeText: "09 giờ 30 phút",
          weekday: "Chủ Nhật",
          month: "THÁNG 02",
          day: "21",
          year: "NĂM 2027",
          lunarDate: "(Tức ngày 16 tháng 01 năm Đinh Mùi)",
        },
        venue: "Tư gia nhà trai",
        address: "Thôn Thượng Khuông - Xã Kẻ Sặt - TP. Hải Phòng",
        mapUrl: "https://maps.app.goo.gl/zBqFphPXwk3jgzSW9",
      },
    ],
  },
  timeline: {
    headerPhoto:
      "https://media.cocohappii.com/optimized/e042c227-0634-45d5-a46f-cbdbd7147a18/231a315c-9334-48aa-ae52-9e128a8dfb9c.jpg",
    targetIso: "2027-02-21T17:30:00+07:00",
    items: [
      {
        id: "tl-1",
        time: "17:00",
        label: "Đón khách",
        text: "Checkin và gửi lời chúc phúc đến cô dâu chú rể",
        icon: "camera" as const,
      },
      {
        id: "tl-2",
        time: "17:30",
        label: "Lễ thành hôn",
        text: "Cùng nhau chứng kiến khoảnh khắc thiêng liêng cùng cô dâu và chú rể",
        icon: "rings" as const,
      },
      {
        id: "tl-3",
        time: "17:45",
        label: "Khai tiệc",
        text: "Cùng nhau ăn tiệc và nâng ly chúc mừng cô dâu và chú rể",
        icon: "wine" as const,
      },
    ],
  },
  gallery: {
    title: "Our Memories",
    subtitle:
      "Được ai đó yêu sâu sắc sẽ mang lại cho bạn sức mạnh, trong khi yêu ai đó sâu sắc sẽ cho bạn dũng khí.",
    photos: [
      "0cec77f7-6fc6-4226-81b2-4d848ec26684.jpg",
      "4decd1d7-cccc-4c8b-960b-0d4d3b310061.jpg",
      "3d64ee5b-4259-4180-9cb7-b9bbf77c1086.jpg",
      "04d8928d-3e9a-4127-b812-9386d226d746.jpg",
      "2058cd7c-0453-4465-8e2b-88d1b2b6e644.jpg",
      "bbc8cc48-6b30-4f13-9d3d-a5b94a35fe87.jpg",
      "7943737e-ce07-434d-8950-94a88ec51cde.jpg",
      "ba7fa274-db32-4d52-829c-23fe4aa147f3.jpg",
    ].map((file) => ({
      thumb: `https://media.cocohappii.com/thumbnails/e042c227-0634-45d5-a46f-cbdbd7147a18/${file}`,
      full: `https://media.cocohappii.com/optimized/e042c227-0634-45d5-a46f-cbdbd7147a18/${file}`,
    })),
  },
  audioUrl:
    "https://media.cocohappii.com/songs/9bca7d98-5ef0-4658-95b1-eccce5f1cbc8.mp3",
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
      id: "p1",
      fullname: "Minh Anh",
      timestamp: "04/11/2026",
      content: "Chúc Thu Hà & Thế Quyền trăm năm hạnh phúc, mãi bên nhau nhé! 💕",
    },
    {
      id: "p2",
      fullname: "Hoàng Nam",
      timestamp: "04/11/2026",
      content: "Happy Wedding hai bạn! Chúc hai bạn sớm có tin vui nha 🥂",
    },
  ] as CommentItem[],
};
