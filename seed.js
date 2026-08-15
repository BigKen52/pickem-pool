const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

const TEAMS = [
  ["ARI", "Arizona Cardinals", "Arizona"], ["ATL", "Atlanta Falcons", "Atlanta"],
  ["BAL", "Baltimore Ravens", "Baltimore"], ["BUF", "Buffalo Bills", "Buffalo"],
  ["CAR", "Carolina Panthers", "Carolina"], ["CHI", "Chicago Bears", "Chicago"],
  ["CIN", "Cincinnati Bengals", "Cincinnati"], ["CLE", "Cleveland Browns", "Cleveland"],
  ["DAL", "Dallas Cowboys", "Dallas"], ["DEN", "Denver Broncos", "Denver"],
  ["DET", "Detroit Lions", "Detroit"], ["GB", "Green Bay Packers", "Green Bay"],
  ["HOU", "Houston Texans", "Houston"], ["IND", "Indianapolis Colts", "Indianapolis"],
  ["JAX", "Jacksonville Jaguars", "Jacksonville"], ["KC", "Kansas City Chiefs", "Kansas City"],
  ["LV", "Las Vegas Raiders", "Las Vegas"], ["LAC", "Los Angeles Chargers", "Los Angeles"],
  ["LAR", "Los Angeles Rams", "Los Angeles"], ["MIA", "Miami Dolphins", "Miami"],
  ["MIN", "Minnesota Vikings", "Minnesota"], ["NE", "New England Patriots", "New England"],
  ["NO", "New Orleans Saints", "New Orleans"], ["NYG", "New York Giants", "New York"],
  ["NYJ", "New York Jets", "New York"], ["PHI", "Philadelphia Eagles", "Philadelphia"],
  ["PIT", "Pittsburgh Steelers", "Pittsburgh"], ["SF", "San Francisco 49ers", "San Francisco"],
  ["SEA", "Seattle Seahawks", "Seattle"], ["TB", "Tampa Bay Buccaneers", "Tampa Bay"],
  ["TEN", "Tennessee Titans", "Tennessee"], ["WAS", "Washington Commanders", "Washington"],
];

async function main() {
  for (const [id, name, city] of TEAMS) {
    await prisma.team.upsert({
      where: { id },
      update: {},
      create: { id, name, city, abbreviation: id },
    });
  }

  const adminEmail = "admin@example.com";
  const existingAdmin = await prisma.user.findUnique({ where: { email: adminEmail } });
  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash("changeme123", 10);
    await prisma.user.create({
      data: {
        email: adminEmail,
        username: "admin",
        passwordHash,
        name: "Pool Organizer",
        role: "ADMIN",
        paymentStatus: "PAID",
      },
    });
    console.log("Created default admin -> email: admin@example.com / password: changeme123 (CHANGE THIS)");
  }

  console.log("Seed complete: 32 teams loaded.");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
