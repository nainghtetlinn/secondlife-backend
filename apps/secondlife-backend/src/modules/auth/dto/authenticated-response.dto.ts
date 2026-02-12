export class AuthenticatedResponseDto {
  user!: {
    id: string;
    email: string;
  };
  token!: string;
}
