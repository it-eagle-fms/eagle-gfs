export const ROUTES = {
  HOME: '/',
  ABOUT: '/about',
  PRODUCTS: '/products',
  PRODUCT_DETAIL: '/products/:productId',
  SERVICES: '/services',
  SERVICE_DETAIL: '/services/:serviceId',
  AMC_SERVICES: '/amc-services',
  BLOG: '/blog',
  BLOG_POST: '/blog/:slug',
  CONTACT: '/contact',
  ADMIN: '/admin',
  ENQUIRIES: '/enquiries',
  DESIGN_SYSTEM: '/design-system',
  NOT_FOUND: '*',
} as const;

export function getServiceRoute(serviceId: string): string {
  return `/services/${serviceId}`;
}

export function getProductRoute(productId: string): string {
  return `/products/${productId}`;
}

export function getBlogPostRoute(slug: string): string {
  return `/blog/${slug}`;
}
