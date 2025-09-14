const signupValidation = (name: string, value: string) => {
  switch (name) {
    case "name":
      if (value.length === 0) return "Name is required";
      return "";

    case "email":
      if (value.length === 0) return "Email is required";
      if (!/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(value))
        return "Email is invalid";
      return "";

    case "password":
      if (value.length === 0) return "Password is required";
      // Must contain uppercase, lowercase, digit, special char, 8-15 chars
      if (
        !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,15}$/.test(
          value
        )
      ) {
        return "Password must be 8-15 characters long, include uppercase, lowercase, a digit, and a special character";
      }
      return "";

    default:
      return "";
  }
};

const loginValidation = (name: string, value: string) => {
  switch (name) {

    case "email":
      if (value.length === 0) return "Email is required";
      
      return "";

    case "password":
      if (value.length === 0) return "Password is required";
      return "";

    default:
      return "";
  }
};

export { signupValidation,loginValidation };
