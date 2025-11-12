export default {
  tableName: 'races',
  fields: [
    { name: 'contest_id', type: 'INTEGER', required: true },
    { name: 'name', type: 'TEXT', required: true },
    { name: 'distance', type: 'INTEGER', required: true },
    { name: 'start_time', type: 'TEXT', required: true },
  ],
};
