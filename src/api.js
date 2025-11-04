export const mockLogin = async (username, password) => {
  if (username === "admin@me.com" && password === "12345") {
    const fakeToken = btoa(
      JSON.stringify({
        name: "Rohan Shinde",
        email: "rohan@gmail.com",
        mobile: "9876543210",
        exp: Date.now() + 1000 * 60 * 60, 
      })
    );
    return { token: fakeToken };
  } else {
    throw new Error("Invalid credentials");
  }
};