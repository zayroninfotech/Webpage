export const company = "Zayron Green Energy Private Limited";
export const solutions = [
  [
    "solar",
    "Solar Power Generation",
    "We assess sunlight, terrain and grid access to plan solar power plants for industrial and commercial demand.",
    "Panel orientation, shading and maintenance access shape the layout. We invite landowners and solar technology providers to share site or equipment details.",
  ],
  [
    "wind",
    "Wind Power Generation",
    "We study local wind patterns to assess the potential for helical vertical-axis wind turbines.",
    "Measurements at turbine height help assess seasonal variation. Road access, nearby communities and transmission routes also guide site selection.",
  ],
  [
    "hybrid",
    "Hybrid Renewable Energy",
    "We evaluate how solar and wind can share infrastructure and serve different hours of demand.",
    "Hourly resource profiles reveal when generation overlaps. Comparing these profiles with available grid capacity informs the design of a solar wind hybrid power plant.",
  ],
  [
    "storage",
    "Optional Battery Storage",
    "In a hybrid system, an optional battery could store surplus electricity for later use.",
    "Storage is a concept for future projects. Whether to include a battery depends on peak loads, discharge duration, available space and the needs of the site.",
  ],
];
export const pages: Record<string, string[]> = {
  "/": [
    "Home",
    "Zayron Green Energy is an emerging renewable energy company in Andhra Pradesh exploring solar, wind and clean energy infrastructure.",
  ],
  "/about": [
    "About Us",
    "Meet Zayron and explore our approach to responsible project development.",
  ],
  "/solutions": [
    "Our Solutions",
    "Explore solar power, helical wind turbines, hybrid systems and optional storage.",
  ],
  "/projects": [
    "Projects",
    "Explore proposed solar power projects in Kakinada and their current assessment stage.",
  ],
  "/sustainability": [
    "Sustainability",
    "How land, water and community needs shape renewable energy infrastructure.",
  ],
  "/partners": [
    "Investors & Partners",
    "Discuss funding, land, equipment or industrial energy needs with Zayron.",
  ],
  "/news": [
    "News & Insights",
    "Read about solar technology, wind energy developments and company updates.",
  ],
  "/contact": [
    "Contact Us",
    "Send an enquiry to Zayron Green Energy Private Limited.",
  ],
  ...Object.fromEntries(
    solutions.map(([id, title, desc]) => ["/solutions/" + id, [title, desc]]),
  ),
};
