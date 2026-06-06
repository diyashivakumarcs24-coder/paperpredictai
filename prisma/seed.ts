import { PrismaClient } from "@prisma/client";
import { createHash } from "crypto";

const prisma = new PrismaClient();

// Simple password hash for seeding (use bcrypt in production)
function hashPassword(password: string): string {
  return createHash("sha256").update(password).digest("hex");
}

async function main() {
  console.log("🌱 Seeding database...");

  // Create demo user
  const user = await prisma.user.upsert({
    where: { email: "demo@paperpredictai.com" },
    update: {},
    create: {
      name: "Demo Student",
      email: "demo@paperpredictai.com",
      passwordHash: hashPassword("Demo@1234"),
    },
  });

  console.log("✅ Created demo user:", user.email);

  // Create sample question papers
  const mathPaper2023 = await prisma.questionPaper.upsert({
    where: { id: "seed-math-2023" },
    update: {},
    create: {
      id: "seed-math-2023",
      title: "CBSE Mathematics 2023",
      subject: "Mathematics",
      year: 2023,
      uploadedBy: user.id,
      extractedText: "Sample extracted text from CBSE Mathematics 2023 paper",
      questions: {
        create: [
          { chapter: "Real Numbers", marks: 1, questionText: "Find the HCF of 96 and 404 by prime factorisation method.", questionType: "SHORT_ANSWER" },
          { chapter: "Polynomials", marks: 2, questionText: "Find the zeroes of the quadratic polynomial x² + 7x + 10.", questionType: "SHORT_ANSWER" },
          { chapter: "Linear Equations", marks: 3, questionText: "Solve the pair of linear equations: 2x + 3y = 11 and 2x - 4y = -24.", questionType: "SHORT_ANSWER" },
          { chapter: "Triangles", marks: 5, questionText: "Prove that the ratio of areas of two similar triangles is equal to the square of the ratio of their corresponding sides.", questionType: "LONG_ANSWER" },
          { chapter: "Trigonometry", marks: 3, questionText: "Prove that: (sin A + cosec A)² + (cos A + sec A)² = 7 + tan²A + cot²A", questionType: "SHORT_ANSWER" },
          { chapter: "Statistics", marks: 3, questionText: "Find the mean of the following data using the assumed mean method.", questionType: "SHORT_ANSWER" },
          { chapter: "Probability", marks: 2, questionText: "A bag contains 3 red balls and 5 black balls. A ball is drawn at random. Find the probability of drawing a red ball.", questionType: "SHORT_ANSWER" },
          { chapter: "Circles", marks: 3, questionText: "Prove that the tangent at any point of a circle is perpendicular to the radius through the point of contact.", questionType: "LONG_ANSWER" },
          { chapter: "Arithmetic Progressions", marks: 2, questionText: "Find the 20th term of the AP: 2, 7, 12, ...", questionType: "SHORT_ANSWER" },
          { chapter: "Coordinate Geometry", marks: 3, questionText: "Find the coordinates of the point which divides the join of (-1, 7) and (4, -3) in the ratio 2:3.", questionType: "SHORT_ANSWER" },
          { chapter: "Surface Areas and Volumes", marks: 5, questionText: "A solid is in the shape of a cone standing on a hemisphere with both their radii being equal to 1 cm and the height of the cone is equal to its radius. Find the volume of the solid.", questionType: "LONG_ANSWER" },
          { chapter: "Quadratics", marks: 2, questionText: "Find the discriminant of the equation 3x² - 2x + 1/3 = 0.", questionType: "SHORT_ANSWER" },
        ],
      },
    },
  });

  const mathPaper2022 = await prisma.questionPaper.upsert({
    where: { id: "seed-math-2022" },
    update: {},
    create: {
      id: "seed-math-2022",
      title: "CBSE Mathematics 2022",
      subject: "Mathematics",
      year: 2022,
      uploadedBy: user.id,
      extractedText: "Sample extracted text from CBSE Mathematics 2022 paper",
      questions: {
        create: [
          { chapter: "Real Numbers", marks: 1, questionText: "The LCM of two numbers is 182 and their HCF is 13. If one of the numbers is 26, find the other.", questionType: "SHORT_ANSWER" },
          { chapter: "Triangles", marks: 3, questionText: "In triangle ABC, DE is parallel to BC. If AD/DB = 3/5, find AE/EC.", questionType: "SHORT_ANSWER" },
          { chapter: "Trigonometry", marks: 5, questionText: "The angle of elevation of the top of a building from the foot of a tower is 30° and the angle of elevation of the top of the tower from the foot of the building is 60°. If the tower is 50 m high, find the height of the building.", questionType: "LONG_ANSWER" },
          { chapter: "Statistics", marks: 3, questionText: "Find the median of the following data: 17, 21, 25, 29, 33, 37.", questionType: "SHORT_ANSWER" },
          { chapter: "Probability", marks: 1, questionText: "A card is drawn from a well-shuffled deck of 52 cards. Find the probability of getting a king.", questionType: "MCQ" },
          { chapter: "Circles", marks: 2, questionText: "Two tangents TP and TQ are drawn to a circle with centre O from an external point T. Prove that angle PTQ = 2 angle OPQ.", questionType: "SHORT_ANSWER" },
          { chapter: "Arithmetic Progressions", marks: 3, questionText: "The sum of first n terms of an AP is 3n² + 4n. Find the AP and the 12th term.", questionType: "SHORT_ANSWER" },
          { chapter: "Polynomials", marks: 2, questionText: "If α and β are the zeroes of the polynomial f(x) = x² - 5x + k such that α - β = 1, find the value of k.", questionType: "SHORT_ANSWER" },
          { chapter: "Surface Areas and Volumes", marks: 5, questionText: "A metallic sphere of radius 4.2 cm is melted and recast into the shape of a cylinder of radius 6 cm. Find the height of the cylinder.", questionType: "LONG_ANSWER" },
          { chapter: "Coordinate Geometry", marks: 2, questionText: "Find the distance between the points (0, 0) and (36, 15).", questionType: "SHORT_ANSWER" },
          { chapter: "Quadratics", marks: 3, questionText: "A train travels 360 km at a uniform speed. If the speed had been 5 km/h more, it would have taken 1 hour less for the same journey. Find the speed of the train.", questionType: "SHORT_ANSWER" },
          { chapter: "Linear Equations", marks: 2, questionText: "For what value of k will the following pair of linear equations have no solution? 3x + y = 1; (2k-1)x + (k-1)y = 2k+1", questionType: "SHORT_ANSWER" },
        ],
      },
    },
  });

  const mathPaper2021 = await prisma.questionPaper.upsert({
    where: { id: "seed-math-2021" },
    update: {},
    create: {
      id: "seed-math-2021",
      title: "CBSE Mathematics 2021",
      subject: "Mathematics",
      year: 2021,
      uploadedBy: user.id,
      extractedText: "Sample extracted text from CBSE Mathematics 2021 paper",
      questions: {
        create: [
          { chapter: "Real Numbers", marks: 1, questionText: "Write whether 2√45 + 3√20 is rational or irrational.", questionType: "MCQ" },
          { chapter: "Triangles", marks: 5, questionText: "State and prove the Pythagoras theorem.", questionType: "LONG_ANSWER" },
          { chapter: "Trigonometry", marks: 3, questionText: "Evaluate: (sin 30° + tan 45° – cosec 60°) / (sec 30° + cos 60° + cot 45°)", questionType: "SHORT_ANSWER" },
          { chapter: "Statistics", marks: 5, questionText: "The following table gives the distribution of the life time of 400 neon lamps. Find the median life time of a lamp.", questionType: "LONG_ANSWER" },
          { chapter: "Probability", marks: 2, questionText: "Two dice are thrown simultaneously. What is the probability that the sum of the two numbers appearing on the top is greater than 9?", questionType: "SHORT_ANSWER" },
          { chapter: "Circles", marks: 3, questionText: "A quadrilateral ABCD is drawn to circumscribe a circle. Prove that AB + CD = AD + BC.", questionType: "SHORT_ANSWER" },
          { chapter: "Arithmetic Progressions", marks: 2, questionText: "How many terms of the AP: 9, 17, 25, ... must be taken to give a sum of 636?", questionType: "SHORT_ANSWER" },
          { chapter: "Surface Areas and Volumes", marks: 3, questionText: "A toy is in the form of a cone of radius 3.5 cm mounted on a hemisphere of same radius. The total height of the toy is 15.5 cm. Find the total surface area of the toy.", questionType: "SHORT_ANSWER" },
          { chapter: "Coordinate Geometry", marks: 3, questionText: "Find the area of the triangle whose vertices are (1, -1), (-4, 6) and (-3, -5).", questionType: "SHORT_ANSWER" },
          { chapter: "Quadratics", marks: 2, questionText: "Find the roots of the equation 5x² - 6x - 2 = 0 by the method of completing the square.", questionType: "SHORT_ANSWER" },
          { chapter: "Polynomials", marks: 1, questionText: "If one zero of the polynomial (a² + 9)x² + 13x + 6a is reciprocal of the other, find the value of a.", questionType: "MCQ" },
          { chapter: "Areas Related to Circles", marks: 3, questionText: "Find the area of the shaded region in the given figure, where ABCD is a square of side 14 cm.", questionType: "SHORT_ANSWER" },
        ],
      },
    },
  });

  console.log("✅ Created sample papers:", mathPaper2023.title, mathPaper2022.title, mathPaper2021.title);
  console.log("\n🎉 Seeding complete!");
  console.log("\n📧 Demo credentials:");
  console.log("   Email: demo@paperpredictai.com");
  console.log("   Password: Demo@1234");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
