import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getFirebaseErrorMessage(error: any): string {
  if (typeof error !== 'object' || error === null || !('code' in error)) {
    return "An unknown error occurred.";
  }
  switch (error.code) {
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/user-not-found':
      return 'No account found with this email.';
    case 'auth/wrong-password':
      return 'Incorrect password. Please try again.';
    case 'auth/email-already-in-use':
      return 'This email is already registered. Please login.';
    case 'auth/weak-password':
      return 'Password should be at least 6 characters.';
    case 'auth/requires-recent-login':
      return 'This action is sensitive and requires recent authentication. Please log in again before retrying.';
    default:
      return 'An unexpected error occurred. Please try again.';
  }
}
