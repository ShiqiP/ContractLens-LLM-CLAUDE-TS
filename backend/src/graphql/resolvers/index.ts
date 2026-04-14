export const resolvers = {
  Query: {
    users: () => {
      // Fetch users from DB
      return [];
    },
  },
  Mutation: {
    createUser: (_: any, { name, email }: any) => {
      // Create user logic
      return { id: '1', name, email };
    },
  },
};