class Validation {
  static isFirstNameValid(value) {
    return value !== "";
  }

  static isEmpty(value) {
    return value == "";
  }
}

export default Validation;
