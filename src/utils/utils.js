export const getAvatarColor = (name) => {
  const colors = [
    { bg: "bg-blue-100", text: "text-blue-600" },
    { bg: "bg-purple-100", text: "text-purple-600" },
    { bg: "bg-amber-100", text: "text-amber-600" },
    { bg: "bg-rose-100", text: "text-rose-600" },
    { bg: "bg-emerald-100", text: "text-emerald-600" },
    { bg: "bg-indigo-100", text: "text-indigo-600" },
    { bg: "bg-cyan-100", text: "text-cyan-600" },
  ];

  // Simple hash to pick a consistent color based on name string
  const index = name ? name.length % colors.length : 0;
  return colors[index];
};
