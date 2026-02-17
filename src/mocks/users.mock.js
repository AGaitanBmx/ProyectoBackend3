import { faker } from "@faker-js/faker";
import { createHash } from "../utils/password.js";

export const generateMockUsers = (quantity = 50) => {
  const users = [];

  // 🔥 Hash una sola vez
  const hashedPassword = createHash("coder123");

  for (let i = 0; i < quantity; i++) {
    users.push({
      first_name: faker.person.firstName(),
      last_name: faker.person.lastName(),
      email: faker.internet.email(),
      password: hashedPassword,
      role: faker.helpers.arrayElement(["user", "admin"]),
      pets: []
    });
  }

  return users;
};