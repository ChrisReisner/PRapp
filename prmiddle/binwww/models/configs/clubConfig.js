export default {
  tableName: 'clubs',
  fields: [
    { name: 'name', type: 'TEXT', required: true },
    { name: 'founded_year', type: 'INTEGER' },
    { name: 'location', type: 'TEXT' },
    { name: 'description', type: 'TEXT' },
  ],
};
