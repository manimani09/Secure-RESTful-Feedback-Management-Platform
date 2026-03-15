// const ADMIN_ROLE_KEY = 'role';
// const ADMIN_ROLE_VALUE = 'admin';

// export function loginAdmin(password) {
//   if (password === 'admin123') {
//       localStorage.setItem(ADMIN_ROLE_KEY, ADMIN_ROLE_VALUE);
//           return true;
//             }
//               return false;
//               }

//               export function isAdmin() {
//                 return localStorage.getItem(ADMIN_ROLE_KEY) === ADMIN_ROLE_VALUE;
//                 }

//                 export function logout() {
//                   localStorage.removeItem(ADMIN_ROLE_KEY);
//                   }


const ADMIN_EMAIL = 'admin@gmail.com';
const ADMIN_PASSWORD = 'admin123';


const ADMIN_ROLE_KEY = 'role';
const ADMIN_ROLE_VALUE = 'admin';
const ADMIN_EMAIL_KEY = 'adminEmail';


export function loginAdmin(email, password) {
if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
localStorage.setItem(ADMIN_ROLE_KEY, ADMIN_ROLE_VALUE);
localStorage.setItem(ADMIN_EMAIL_KEY, ADMIN_EMAIL);
return true;
}
return false;
}


export function isAdmin() {
return (
localStorage.getItem(ADMIN_ROLE_KEY) === ADMIN_ROLE_VALUE &&
localStorage.getItem(ADMIN_EMAIL_KEY) === ADMIN_EMAIL
);
}

export function logout() {
localStorage.removeItem(ADMIN_ROLE_KEY);
localStorage.removeItem(ADMIN_EMAIL_KEY);
}