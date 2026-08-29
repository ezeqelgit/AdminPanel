export const HEADER_BY_ROUTE = {
  '/Registration': {
    title: 'Registration',
    hint: 'If you have an account, click',
    action: 'log in',
    to: '/Authorization',
  },
  '/Authorization': {
    title: 'Authorization',
    hint: 'If you don\'t have an account, click',
    action: 'sign in',
    to: '/Registration',
  },
} as const
