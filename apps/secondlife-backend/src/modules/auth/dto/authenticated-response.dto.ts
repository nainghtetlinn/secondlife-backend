export class AuthenticatedResponseDto {
  user!: {
    id: string;
    email: string;
    role: string;
  };
  token!: string;
}
