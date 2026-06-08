import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Role } from '@prisma/client';

export class UserResponseDto {
  @ApiProperty({ example: 'clx1abc123' })
  id: string;

  @ApiProperty({ example: 'user@example.com' })
  email: string;

  @ApiPropertyOptional({ example: 'Иван Иванов', nullable: true })
  name: string | null;

  @ApiProperty({ enum: Role, example: Role.USER })
  role: Role;
}

export class AuthResponseDto {
  @ApiProperty({ description: 'JWT access token (15m)' })
  accessToken: string;

  @ApiProperty({ description: 'JWT refresh token (7d)' })
  refreshToken: string;

  @ApiProperty({ type: UserResponseDto })
  user: UserResponseDto;
}

export class TokenPairDto {
  @ApiProperty({ description: 'JWT access token (15m)' })
  accessToken: string;

  @ApiProperty({ description: 'JWT refresh token (7d)' })
  refreshToken: string;
}
