if (!process.env.NEXT_PUBLIC_API_URL) {
  throw new Error("BACKEND_URL is not defined in environment variables");
}

export const API: string = process.env.NEXT_PUBLIC_API_URL;
export const LOGIN = `${API}/api/v1/auth/login`;
export const SIGNUP = `${API}/api/v1/auth/login`;
export const INSTANT_LOGIN = `${API}/api/v1/auth/login`;
export const QUESTIONS = `${API}/api/v1/questions`;
export const TRAININGPACKAGES = `${API}/api/v2/training_packages?package_type=group_training`;
export const TASTER_SESSION_BOOKING = `${API}/api/v2/taster_session_bookings`;
export const CONTACT = `${API}/api/v2/forms`;
export const NEWS_LETTER = `${API}/api/v2/news_letters`;
export const PRODUCTS = `${API}/api/v2/products`;
export const CHECKOUT = `${API}/api/v2/checkouts`;
export const ORDERS = `${API}/api/v2/orders`;