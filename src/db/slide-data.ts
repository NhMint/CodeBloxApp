import { ImageSourcePropType } from "react-native";
import { MemberImageProps } from "../screens/home/component/MemberImage";
import { IData } from "../types";
import { getRandomArray } from "../utils/function";

export const basic: IData[] = [
  {
    id: 1,
    image: require("../assets/tech1.png"),
    title: "Introduction to Web Development",
    description:
      "In this lesson, students will be introduced to the fundamentals of web development. We'll explore what web development is, the different roles involved (such as front-end, back-end, and full-stack development), and the technologies that power modern websites. Learners will gain an overview of how websites work, the structure of the web (clients, servers, browsers), and the basic tools used in web development. This lesson lays the groundwork for understanding how web pages are created and delivered across the internet.",
    videoUrl: "https://www.youtube.com/embed/GHUe4m9s6Zk?si=GwQIoYwDuaFe1jlC",
    content: [
      "Learn what web development is, its roles and real-world applications",
      "Understand the difference between front-end and back-end development",
      "Get familiar with the three core languages: HTML, CSS, and JavaScript",
      "Understand how websites work through the client-server model",
      "Choose and use popular development tools suitable fnor beginners",
    ],
  },
  {
    id: 2,
    image: require("../assets/IntroPython.png"),
    title: "Introduction to Python", 
    description:
      "Bài học này giúp bạn hiểu sơ về Python, cách cài đặt và chạy chương trình đầu tiên trên máy tính",
    videoUrl: "https://www.youtube.com/embed/Sg4GMVMdOPo?list=PLZPZq0r_RZOOkUQbat8LyQii36cJf2SWT",
    content: [
      "Cài đặt Python & IDE (VSCode, PyCharm, Jupyter)",
      "Viết chương trình Hello, world! (lệnh print())",
      "Cách chạy file .py, dùng terminal, REPL",
      "",
      "",
    ],
  },
  {
    id: 3,
    image: require("../assets/Python1.png"),
    title: "Bài 1: Biến",
    description:
      "Trong bài học này, bạn hiểu được cách gắn giá trị",
    videoUrl: "https://www.youtube.com/embed/7IoQ5BGkTJo?list=PLZPZq0r_RZOOkUQbat8LyQii36cJf2SWT",
    content: [
      "",
    ],
  },
  {
    id: 4,
    image: require("../assets/Python2.png"),
    title: "Bài 2: Kiểu dữ liệu",
    description:
      "In this lesson, you will deepen your understanding of JavaScript by learning about key programming concepts that enable you to write more organized and efficient code. You’ll explore how to use functions to encapsulate reusable logic, manage collections of data with arrays, and structure complex data using objects.",
    videoUrl: "https://www.youtube.com/embed/Qtq83lAoogM?list=PLZPZq0r_RZOOkUQbat8LyQii36cJf2SWT",
    content: [
      "",
    ],
  },
  {
    id: 5,
    image: require("../assets/Python3.png"),
    title: "Bài 3: Lệnh Input",
    description:
      "Bài học này sẽ giúp bạn biết cách cho dữ liệu từ bàn phím vào chương trình",
    videoUrl: "https://www.youtube.com/embed/nMCOB8KElwo?list=PLZPZq0r_RZOOkUQbat8LyQii36cJf2SWT",
    content: [
      "",
    ],
  },
  {
    id: 6,
    image: require("../assets/Python4.png"),
    title: "Bài 4: Toán tử",
    description:
      "Bài học này sẽ nói về cách sử dụng các phép tính trong lập trình",
    videoUrl: "https://www.youtube.com/embed/jc7TBgMS_kw?list=PLZPZq0r_RZOOkUQbat8LyQii36cJf2SWT",
    content: [
      "",
    ],
  },
  {
    id: 7,
    image: require("../assets/Python5.png"),
    title: "Bài 5: Câu lệnh điều kiện",
    description:
      "Lệnh điều kiện cho phép chương trình rẽ nhánh và thực hiện các hành động khác nhau dựa trên việc một điều kiện có đúng hay không",
    videoUrl: "https://www.youtube.com/embed/FvMPfrgGeKs?list=PLZPZq0r_RZOOkUQbat8LyQii36cJf2SWT",
    content: [
      "",
    ],
  },
  {
    id: 8,
    image: require("../assets/Python6.png"),
    title: "Bài 6: Vòng lặp for",
    description:
      "",
    videoUrl: "https://www.youtube.com/embed/KWgYha0clzw?list=PLZPZq0r_RZOOkUQbat8LyQii36cJf2SWT",
    content: [
      "",
    ],
  },
  {
    id: 9,
    image: require("../assets/Python7.png"),
    title: "Bài 7: Danh sách",
    description:
      "",
      videoUrl: "https://www.youtube.com/embed/gOMW_n2-2Mw?list=PLZPZq0r_RZOOkUQbat8LyQii36cJf2SWT",
      content: [
        "Sử dụng List, Tuple, Set",
      ],
  },
];

export const intermediate: IData[] = [
  {
    id: 11,
    image: require("../assets/Python8.png"),
    title: "Bài 8: Dictionary",
    description:
      "Giúp học viên nắm vững các cấu trúc dữ liệu nâng cao ngoài list và biết cách ứng dụng chúng",
    videoUrl: "https://www.youtube.com/embed/MZZSMaEAC2g?list=PLZPZq0r_RZOOkUQbat8LyQii36cJf2SWT",
    content: [
      "Người dùng nhập từ, chương trình trả nghĩa (hoặc ngược lại)",
      "Dùng dictionary để lưu dữ liệu",
    ],
  },
  {
    id: 12,
    image: require("../assets/Python9.png"),
    title: "Bài 9: Function",
    description:
      "Luyện tập định nghĩa hàm, truyền tham số, trả về kết quả, và xử lý input",
    videoUrl: "https://www.youtube.com/embed/89cGQjB5R4M?list=PLZPZq0r_RZOOkUQbat8LyQii36cJf2SWT",
    content: [
      "Viết các hàm để có thể tái sử dụng lại ",
      "Viết các hàm: add(a,b), subtract(a,b), multiply(a,b), divide(a,b)",
    ],
  },
   {
    id: 13,
    image: require("../assets/Python10.png"),
    title: "Bài 10: Modules",
    description:
      "Làm quen với các modules có sẵn trong Python",
    videoUrl: "https://www.youtube.com/embed/XcfxkHrHTVE?list=PLZPZq0r_RZOOkUQbat8LyQii36cJf2SWT",
    content: [
      'Sử dụng help("modules") để xem các modules có sẵn',
      "Sử dụng lệnh import để truy cập vào module nhât định",
      "Sử dụng nhiều kiểu import khác nhau",
    ],
  },
   {
    id: 14,
    image: require("../assets/Python11.png"),
    title: "Bài 11: Xử lí lỗi",
    description:
      "Luyện tập try/except và xử lý lỗi trong chương trình thực tế",
    videoUrl: "https://www.youtube.com/embed/V_NXT2-QIlE?list=PLZPZq0r_RZOOkUQbat8LyQii36cJf2SWT",
    content: [
      "Sử các lỗi ValueError",
      ""
    ],
  },
   {
    id: 15,
    image: require("../assets/Python12.png"),
    title: "Bài 12: Đọc file .txt",
    description:
      "Học cách đọc/ghi file văn bản và ứng dụng vào quản lý dữ liệu.",
    videoUrl: "https://www.youtube.com/embed/LpZmZs2_BC4",
    content: [
      "",
    ],
  },
];
export const project: IData[] = [
  {
    id: 21,
    image: require("../assets/quizGame.png"),
    title: "Project: Quiz Game",
    description:
      "",
    videoUrl: "https://www.youtube.com/embed/zehwgTB0vV8",
    content: [
      "",
    ],
  },
  {
    id: 22,
    image: require("../assets/Ro-pa-si.png"),
    title: "Project: Rock - Paper - Scissors",
    description:
      "",
    videoUrl: "https://www.youtube.com/embed/fn68QNcatfo",
    content: [
      "",
    ],
  },
  {
    id: 23,
    image: require("../assets/HangMan.png"),
    title: "Project: Hang Man",
    description:
      "",
    videoUrl: "https://www.youtube.com/embed/ag8NtD1e0Kc",
    content: [
      "",
    ],
  },
  {
    id: 24,
    image: require("../assets/XO.png"),
    title: "Project: Tic-Tac-Toe (XO)",
    description:
      "",
    videoUrl: "https://www.youtube.com/embed/V9MbQ2Xl4CE",
    content: [
      "",
    ],
  },
  {
    id: 25,
    image: require("../assets/Snake.png"),
    title: "Project: Snake Game",
    description:
      "",
    videoUrl: "https://www.youtube.com/embed/bfRwxS5d0SI",
    content: [
      "",
    ],
  },
];

const mergedLessons: IData[] = [...basic, ...intermediate, ...project];

// Lấy 5 phần tử ngẫu nhiên từ mảng đã xáo trộn
const selectedLessons = getRandomArray(mergedLessons, 5);

// Tạo mảng populars
export const populars: { image: ImageSourcePropType; lesson: IData }[] =
  selectedLessons.map((lesson) => ({
    image: lesson.image,
    lesson,
  }));

// export const populars: { image: ImageSourcePropType; lesson: IData }[] = [
//   {
//     image: require("../assets/popular-image1.png"),
//     lesson: basic[0],
//   },
//   {
//     image: require("../assets/popular-image2.png"),
//     lesson: basic[1],
//   },
//   {
//     image: require("../assets/popular-image3.png"),
//     lesson: intermediate[0],
//   },
//   {
//     image: require("../assets/popular-image4.png"),
//     lesson: intermediate[1],
//   },
//   {
//     image: require("../assets/popular-image5.png"),
//     lesson: advanced[1],
//   },
// ];

const selectedHeaderLessons = getRandomArray(mergedLessons, 5);

export const headerSlideData: MemberImageProps[] = selectedHeaderLessons.map(
  (lesson, index) => ({
    name: `slideimg${index + 1}`,
    image: lesson.image,
    lesson,
  })
);

// export const headerSlideData: MemberImageProps[] = [
//   {
//     name: "slideimg",
//     image: require("../assets/slide1.png"),
//     lesson: basic[0],
//   },
//   {
//     name: "slideimg",
//     image: require("../assets/slide1.png"),
//     lesson: intermediate[0],
//   },
//   {
//     name: "slideimg",
//     image: require("../assets/slide1.png"),
//     lesson: advanced[0],
//   },
// ];
