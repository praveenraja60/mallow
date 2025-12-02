// Mock API to simulate reqres.in functionality
export interface User {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  avatar: string;
  job_title?: string;
  department?: string;
  phone?: string;
  join_date?: string;
  status?: 'active' | 'inactive' | 'pending';
}

export interface UsersResponse {
  page: number;
  per_page: number;
  total: number;
  total_pages: number;
  data: User[];
}

export interface LoginResponse {
  token: string;
}

// Mock data
const mockUsers: User[] = [
  {
    id: 1,
    email: "george.bluth@reqres.in",
    first_name: "George",
    last_name: "Bluth",
    avatar: "https://reqres.in/img/faces/1-image.jpg",
    job_title: "Senior Developer",
    department: "Engineering",
    phone: "+1 (555) 123-4567",
    join_date: "2023-01-15",
    status: "active"
  },
  {
    id: 2,
    email: "janet.weaver@reqres.in",
    first_name: "Janet",
    last_name: "Weaver",
    avatar: "https://reqres.in/img/faces/2-image.jpg",
    job_title: "Product Manager",
    department: "Product",
    phone: "+1 (555) 234-5678",
    join_date: "2022-11-20",
    status: "active"
  },
  {
    id: 3,
    email: "emma.wong@reqres.in",
    first_name: "Emma",
    last_name: "Wong",
    avatar: "https://reqres.in/img/faces/3-image.jpg",
    job_title: "UX Designer",
    department: "Design",
    phone: "+1 (555) 345-6789",
    join_date: "2023-03-10",
    status: "active"
  },
  {
    id: 4,
    email: "eve.holt@reqres.in",
    first_name: "Eve",
    last_name: "Holt",
    avatar: "https://reqres.in/img/faces/4-image.jpg",
    job_title: "Marketing Lead",
    department: "Marketing",
    phone: "+1 (555) 456-7890",
    join_date: "2022-08-05",
    status: "pending"
  },
  {
    id: 5,
    email: "charles.morris@reqres.in",
    first_name: "Charles",
    last_name: "Morris",
    avatar: "https://reqres.in/img/faces/5-image.jpg",
    job_title: "DevOps Engineer",
    department: "Engineering",
    phone: "+1 (555) 567-8901",
    join_date: "2023-02-28",
    status: "active"
  },
  {
    id: 6,
    email: "tracey.ramos@reqres.in",
    first_name: "Tracey",
    last_name: "Ramos",
    avatar: "https://reqres.in/img/faces/6-image.jpg",
    job_title: "Sales Director",
    department: "Sales",
    phone: "+1 (555) 678-9012",
    join_date: "2022-12-12",
    status: "inactive"
  }
];

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const authAPI = {
  login: async (email: string, password: string): Promise<LoginResponse> => {
    await delay(500); // Simulate network delay
    
    // Valid credentials for mock API
    if (email === 'eve.holt@reqres.in' && password === 'cityslicka') {
      return { token: 'QpwL5tke4Pnpja7X4' };
    }
    
    throw new Error('Invalid credentials');
  },
};

export const usersAPI = {
  getUsers: async (page: number = 1): Promise<UsersResponse> => {
    await delay(300);
    
    const perPage = 6;
    const startIndex = (page - 1) * perPage;
    const endIndex = startIndex + perPage;
    const pageUsers = mockUsers.slice(startIndex, endIndex);
    
    return {
      page,
      per_page: perPage,
      total: mockUsers.length,
      total_pages: Math.ceil(mockUsers.length / perPage),
      data: pageUsers
    };
  },
  
  getUser: async (id: number): Promise<{ data: User }> => {
    await delay(300);
    
    const user = mockUsers.find(u => u.id === id);
    if (!user) {
      throw new Error('User not found');
    }
    
    return { data: user };
  },
  
  createUser: async (userData: Partial<User>): Promise<User> => {
    await delay(400);
    
    const newUser: User = {
      id: Math.max(...mockUsers.map(u => u.id)) + 1,
      email: userData.email || '',
      first_name: userData.first_name || '',
      last_name: userData.last_name || '',
      avatar: userData.avatar || `https://reqres.in/img/faces/${Math.floor(Math.random() * 6) + 1}-image.jpg`
    };
    
    mockUsers.push(newUser);
    return newUser;
  },
  
  updateUser: async (id: number, userData: Partial<User>): Promise<User> => {
    await delay(400);
    
    const userIndex = mockUsers.findIndex(u => u.id === id);
    if (userIndex === -1) {
      throw new Error('User not found');
    }
    
    mockUsers[userIndex] = { ...mockUsers[userIndex], ...userData };
    return mockUsers[userIndex];
  },
  
  deleteUser: async (id: number): Promise<void> => {
    await delay(300);
    
    const userIndex = mockUsers.findIndex(u => u.id === id);
    if (userIndex === -1) {
      throw new Error('User not found');
    }
    
    mockUsers.splice(userIndex, 1);
  },
};