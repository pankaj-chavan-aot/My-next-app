// // export interface User {
// //   id: number;
// //   email: string;
// //   name: string;
// //   role: 'admin' | 'user';
// //   created_at: string;
// // }

// // export interface Product {
// //   id: number;
// //   name: string;
// //   description: string;
// //   price: number;
// //   created_by: number;
// //   created_at: string;
// // }

// // export interface AuthRequest extends Request {
// //   user?: User;
// // }

// export interface User {
//   id: number;
//   email: string;
//   name: string;
//   role: 'admin' | 'user';
//   created_at: string;
// }

// export interface Product {
//   id: number;
//   name: string;
//   description: string;
//   price: number;
//   created_by: number;
//   created_by_name?: string; // Add this optional property
//   created_at: string;
// }

// export interface AuthRequest extends Request {
//   user?: User;
// }
export interface User {
  id: number;
  email: string;
  name: string;
  role: 'admin' | 'user';
  created_at: string;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  created_by: number;
  created_by_name?: string;
  created_at: string;
}

export interface AuthRequest extends Request {
  user?: User;
}

// Edit Product form साठी type
export interface EditProductForm {
  name: string;
  description: string;
  price: string;
}