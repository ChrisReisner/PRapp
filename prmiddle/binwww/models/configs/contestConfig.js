export default {
  tableName: 'contests',
  fields: [
    { name: 'name', type: 'TEXT', required: true },
    { name: 'date', type: 'TEXT', required: true },
    { name: 'location', type: 'TEXT', required: true },
    { name: 'description', type: 'TEXT' },
  ],
};
