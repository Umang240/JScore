// Authentication Service using Closure
function createAuthService(initialPassword) {
  let password = initialPassword; // private variable

  function validatePassword(input) {
    return input === password;
  }

  function changePassword(newPass) {
    password = newPass;
    console.log("Password updated successfully.");
  }


  return {
    validatePassword,
    changePassword,
  };
}

// User Constructor
function User(username, authService) {
  this.username = username;
  this.loggedIn = false;
  this.authService = authService;
}

// Prototype Methods
User.prototype.login = function(inputPassword) {
  if (this.authService.validatePassword(inputPassword)) {
    this.loggedIn = true;
    console.log(`${this.username} logged in successfully.`);
  } else {
    console.log(`Login failed ${this.username}. password is incorrect.`);
  }
};

User.prototype.logout = function() {
  this.loggedIn = false;
  console.log(`${this.username} logged out successfully.`);
};

User.prototype.showStatus = function() {
  console.log(`${this.username} → ${this.loggedIn ? "Logged In" : "Logged Out"}`);
};


const auth = createAuthService("secret123");

const user1 = new User("Umang", auth);
const user2 = new User("Alice", auth);

user1.login("wrongPass");       
user1.login("secret123");       
user1.showStatus();                      

auth.changePassword("newPass");

user1.logout();                 
user1.login("secret123");       
user1.login("newPass");         
user1.showStatus();             