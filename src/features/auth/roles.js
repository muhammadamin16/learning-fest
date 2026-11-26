export const accounts = {
  admin: { name: 'Platforma administratori', label: 'Super Admin', home: '/admin' },
  teacher: { name: 'Madina Karimova', label: 'O‘qituvchi', home: '/teacher' },
  student: { name: 'Aziz Rustamov', label: 'O‘quvchi', home: '/student' },
};

export function validRole(role) {
  return typeof role === 'string' && Object.hasOwn(accounts, role);
}

export function canOpen(currentRole, requiredRole) {
  return validRole(currentRole) && currentRole === requiredRole;
}
