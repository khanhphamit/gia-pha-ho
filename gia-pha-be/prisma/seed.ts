import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import { familyData, familyRelations } from './familyData';

// Create PrismaClient with empty options object (will use prisma.config.ts)
const prisma = new PrismaClient({} as any);

async function main() {
  try {
    // Clear existing data
    await prisma.edge.deleteMany({});
    await prisma.person.deleteMany({});

    console.log('🧹 Cleared existing data');

    // Insert Person data
    const personMap = new Map<string, number>();

    for (const person of familyData) {
      const createdPerson = await prisma.person.create({
        data: {
          nodeId: person.id,
          firstName: person.firstName,
          sex: person.sex,
          generation: extractGeneration(person.id),
        },
      });

      personMap.set(person.id, createdPerson.id);
      console.log(`✅ Created person: ${person.firstName} (${person.id})`);
    }

    console.log(`\n📊 Total persons created: ${familyData.length}`);

    // Insert Edge data
    let edgeCount = 0;
    for (const relation of familyRelations) {
      const sourceId = personMap.get(relation.source);
      const targetId = personMap.get(relation.target);

      if (sourceId && targetId) {
        await prisma.edge.create({
          data: {
            source: relation.source,
            target: relation.target,
          },
        });
        edgeCount++;
        console.log(`✅ Created edge: ${relation.source} -> ${relation.target}`);
      }
    }

    console.log(`\n📊 Total relations created: ${edgeCount}`);
    console.log('✨ Seed completed successfully!');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

// Helper function to extract generation from nodeId
function extractGeneration(nodeId: string): number | null {
  const match = nodeId.match(/^(\d+)/);
  if (match) {
    return parseInt(match[1], 10);
  }
  return null;
}

main();
