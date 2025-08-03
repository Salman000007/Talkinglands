const mockData = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      geometry: { type: "Point", coordinates: [77.5946, 12.9716] },
      properties: {
        name: "Bengaluru Tech Fest",
        description:
          "Annual tech festival showcasing AI, robotics, and startups. Held at Bangalore Palace Grounds. Entry Free.",
      },
    },
    {
      type: "Feature",
      geometry: { type: "Point", coordinates: [77.6412, 12.9352] },
      properties: {
        name: "Open Mic Night",
        description:
          "Stand-up comedy and music at Koramangala Social. Starts at 7:30 PM. Free entry.",
      },
    },
    {
      type: "Feature",
      geometry: { type: "Point", coordinates: [77.5667, 12.9857] },
      properties: {
        name: "Food Truck Carnival",
        description:
          "Experience a range of cuisines from 20+ food trucks at Sankey Tank Road. 5:00 PM onward.",
      },
    },
    {
      type: "Feature",
      geometry: { type: "Point", coordinates: [77.6033, 12.9279] },
      properties: {
        name: "Art & Craft Fair",
        description:
          "Handmade art and crafts exhibition in Jayanagar 4th Block. 10:00 AM to 8:00 PM.",
      },
    },
    {
      type: "Feature",
      geometry: { type: "Point", coordinates: [77.6101, 13.0362] },
      properties: {
        name: "Live Rock Concert",
        description:
          "Local rock bands performing live at Hebbal Amphitheatre. Tickets ₹499.",
      },
    },
    {
      type: "Feature",
      geometry: { type: "Point", coordinates: [77.6289, 12.9121] },
      properties: {
        name: "Startup Pitch Night",
        description:
          "Early-stage startups pitch to investors at HSR Club. 6:00 PM onwards.",
      },
    },
  ],
};

export default mockData;
