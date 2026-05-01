export type DashboardStat = {
  label: string;
  value: string;
  accent: string;
};

export type RevenuePoint = {
  month: string;
  revenue: number;
};

export type TopicPoint = {
  name: string;
  value: number;
  color: string;
};

export type TeacherEarning = {
  name: string;
  earnings: number;
};

export type StudentEngagement = {
  name: string;
  courses: number;
  progress: number;
  accent: string;
};

export const dashboardSummary = {
  title: "Platform Performance Dashboard",
  subtitle: "Reviewing data from Nov 2025 to Apr 2026",
  badgeLabel: "Live Data Simulation",
};

export const dashboardStats: DashboardStat[] = [
  { label: "Total Revenue", value: "$24,193", accent: "#4E5DD8" },
  { label: "Total Students", value: "5", accent: "#FF0B74" },
  { label: "Active Enrollments", value: "200", accent: "#58B368" },
  { label: "Avg Course Rating", value: "4.8 / 5", accent: "#FF9F0A" },
];

export const revenueTrendData: RevenuePoint[] = [
  { month: "Nov", revenue: 10500 },
  { month: "Dec", revenue: 3900 },
  { month: "Jan", revenue: 3100 },
  { month: "Feb", revenue: 3050 },
  { month: "Mar", revenue: 3300 },
  { month: "Apr", revenue: 150 },
];

export const topicDistribution: TopicPoint[] = [
  { name: "Data Science", value: 18, color: "#4E5DD8" },
  { name: "Cloud Computing", value: 22, color: "#FF0B74" },
  { name: "Cybersecurity", value: 13, color: "#53B45E" },
  { name: "DevOps", value: 14, color: "#FF9F0A" },
  { name: "UI/UX Design", value: 15, color: "#22B8CF" },
  { name: "Web Development", value: 18, color: "#9C27B0" },
];

export const teacherEarningsData: TeacherEarning[] = [
  { name: "Prof. Xavier", earnings: 12000 },
  { name: "Dr. Strange", earnings: 6000 },
  { name: "Tony Stark", earnings: 5800 },
  { name: "Natasha Romanoff", earnings: 5600 },
];

export const studentEngagementData: StudentEngagement[] = [
  { name: "Alice Ghosh", courses: 45, progress: 48, accent: "#4DA3FF" },
  { name: "Bob Smith", courses: 43, progress: 61, accent: "#4F8EF7" },
  { name: "Charlie Day", courses: 30, progress: 56, accent: "#3CA7D8" },
  { name: "Diana Prince", courses: 45, progress: 49, accent: "#5C9BFF" },
  { name: "Ethan Hunt", courses: 37, progress: 47, accent: "#3D7BFF" },
];

export const dashboardFootnote =
  "* Data is simulated for demonstration purposes. All identifiers are synthetic.";
