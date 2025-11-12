export default {
  tableName: 'users',
  fields: [
    { name: 'username', type: 'TEXT', required: true },
    { name: 'email', type: 'TEXT', required: true },
    { name: 'password_hash', type: 'TEXT', required: true },
    { name: 'role', type: 'TEXT', default: "'user'" },
  ],
};
