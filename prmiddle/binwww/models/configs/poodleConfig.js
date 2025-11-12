// poodleConfig.js (als ES-Modul)
export default {
  tableName: 'poodles',
  fields: [
    { name: 'name', type: 'TEXT', required: true },
    { name: 'age', type: 'INTEGER' },
    { name: 'color', type: 'TEXT' },
  ],
};

