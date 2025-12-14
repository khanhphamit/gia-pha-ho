import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class AppService {
  private prisma = new PrismaClient();

  getHello(): string {
    return 'Hello World!';
  }

  async getGraphData() {
    // Lấy tất cả Person từ database
    const persons = await this.prisma.person.findMany({
      orderBy: { id: 'asc' },
    });

    // Lấy tất cả Edge từ database
    const edges = await this.prisma.edge.findMany({
      orderBy: { id: 'asc' },
    });

    // Chuyển đổi Person thành initialNodes format
    const initialNodes = persons.map((person) => ({
      id: person.nodeId,
      type: 'person',
      data: {
        label: person.firstName || '?',
        sex: person.sex,
      },
      position: { x: 0, y: 0 }, // Default position, có thể cập nhật sau
    }));

    // Chuyển đổi Edge thành initialEdges format
    const initialEdges = edges.map((edge) => ({
      id: `${edge.source}-${edge.target}`,
      source: edge.source,
      target: edge.target,
    }));

    return {
      initialNodes,
      initialEdges,
    };
  }
}
