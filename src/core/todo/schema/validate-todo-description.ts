type ValidateTodoDescription = {
  success: boolean;
  errors: string[];
};

export function validateTodoDescription(
  description: string,
): ValidateTodoDescription {
  const errors = [];
  if (description.length <= 3) {
    errors.push('A descrição deve conter mais de 3 caracteres');
  }

  //outras checagens

  return {
    success: errors.length === 0,
    errors,
  };
}
