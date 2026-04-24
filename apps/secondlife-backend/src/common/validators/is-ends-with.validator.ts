import {
  type ValidationArguments,
  ValidatorConstraint,
  type ValidatorConstraintInterface,
} from 'class-validator'

@ValidatorConstraint({ name: 'customEndsWith', async: false })
export class IsEndsWith implements ValidatorConstraintInterface {
  validate(value: unknown, args: ValidationArguments) {
    if (typeof value !== 'string') return false
    if (!Array.isArray(args.constraints) || args.constraints.length === 0)
      return false

    const suffixes = args.constraints.filter(
      (constraint): constraint is string => typeof constraint === 'string',
    )

    return suffixes.some((suffix) => value.endsWith(suffix))
  }

  defaultMessage(args: ValidationArguments) {
    const suffixes = Array.isArray(args.constraints)
      ? args.constraints.filter(
          (constraint): constraint is string => typeof constraint === 'string',
        )
      : []

    return `${args.property} must end with one of the following values: ${suffixes.join(', ')}`
  }
}
