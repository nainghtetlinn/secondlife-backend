import { BadRequestException, ValidationError } from '@nestjs/common';

export class ValidationFailedException extends BadRequestException {
  validationErrors: Record<string, string[]>;

  constructor(errors: ValidationError[]) {
    const result: Record<string, string[]> = {};

    for (const err of errors) {
      if (err.constraints) {
        result[err.property] = Object.values(err.constraints);
      }
    }

    super('Validation failed');
    this.validationErrors = result;
  }
}
