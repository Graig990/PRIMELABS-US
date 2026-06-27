export interface Product {
  slug: string;
  name: string;
  category: string;
  shortDescription: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  purity: string;
  form: string;
  size: string;
  rating: number;
  reviewCount: number;
  badges: string[];
  image: string;
  gallery: string[];
  specs: { label: string; value: string }[];
  faqs: { question: string; answer: string }[];
  batchNumber: string;
  popularity: number;
  isNew: boolean;
  isBestSeller: boolean;
}

export interface Review {
  id: string;
  productSlug: string;
  author: string;
  rating: number;
  date: string;
  title: string;
  body: string;
  verified: boolean;
}

export interface LabReport {
  batchNumber: string;
  productName: string;
  productSlug: string;
  testDate: string;
  lab: string;
  purity: string;
  status: "Pass" | "Pass with Notes";
  fileSize: string;
}

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  image: string;
  content: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  quote: string;
  verified: boolean;
}
