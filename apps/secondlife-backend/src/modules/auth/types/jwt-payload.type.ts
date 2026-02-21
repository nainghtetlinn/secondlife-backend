export type JwtPayload = {
  sub: string;
  email: string;
  role: 'MODERATOR' | 'USER';
};
