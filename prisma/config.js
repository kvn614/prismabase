import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const schema = {
  entities: [
    { name: 'User', fields: [{ name: 'id', type: 'Int' }, { name: 'name', type: 'String' }] },
    { name: 'Post', fields: [{ name: 'id', type: 'Int' }, { name: 'title', type: 'String' }] }
  ],
  relations: []
};

export { schema };