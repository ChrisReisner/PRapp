export default {
  tableName: 'owners',
  fields: [
    { name: 'user_id', type: 'INTEGER', required: true },
    { name: 'first_name', type: 'TEXT', required: true },
    { name: 'last_name', type: 'TEXT', required: true },
    { name: 'address', type: 'TEXT' },
  ],
};
