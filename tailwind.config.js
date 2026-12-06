// tailwind.config.js
export default {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        palette: {
          calmGreen: "#7FAF9B", // الأخضر الهادئ
          medicalTeal: "#4FAFAD", // التركواز الطبي
          sage: "#A8BFA3", // الأخضر الفاتح Sage
          warmWhite: "#FAF8F2", // الأبيض الدافئ
          cream: "#F2E8D5", // الكريمي
          softPeach: "#F3C6AE", // لمسات خوخيّة خفيفة
          ink: "#263B35",
          muted: "#68756F",
          border: "#E8E3D8",
          softSage: "#EDF5F1",
          paleSage: "#E8F4EF",
        },
      },
    },
  },
};
